import { clampDeviation } from './settings';
import type { PitchFrame } from '@/lib/audio/mic';
import { parseSwara, swaraLabel, tokenForPitchClass, type System } from '@/lib/music/swaras';
import type { Raag } from '@/lib/music/raags';
import { raagPitchClasses } from '@/lib/music/raags';

export interface Segment { start: number; end: number; semitone: number; cents: number[]; median: number }

const median = (a: number[]) => { const s = [...a].sort((x, y) => x - y); const m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const std = (a: number[]) => { const m = a.reduce((x, y) => x + y, 0) / a.length; return Math.sqrt(a.reduce((x, y) => x + (y - m) ** 2, 0) / a.length); };

/** Splits a pitch line into held notes: runs of frames that stay near one semitone. */
export function segmentNotes(frames: PitchFrame[], minDur = 0.15): Segment[] {
  const segs: Segment[] = [];
  let cur: Segment | null = null;
  const dt = frames.length > 1 ? frames[1].t - frames[0].t : 0.05;
  const close = () => { if (cur && cur.end - cur.start >= minDur - 1e-6) { cur.median = median(cur.cents); cur.semitone = Math.round(cur.median / 100); segs.push(cur); } cur = null; };
  for (const f of frames) {
    if (f.c === null) { close(); continue; }
    const semi = Math.round(f.c / 100);
    if (cur && Math.abs(f.c - median(cur.cents.slice(-6))) <= 60) {
      cur.cents.push(f.c); cur.end = f.t + dt;
    } else { close(); cur = { start: f.t, end: f.t + dt, semitone: semi, cents: [f.c], median: f.c }; }
  }
  close();
  return segs;
}

export interface NoteResult { target: string; sung: string | null; correct: boolean; centsOff: number | null; steadiness: number | null; onsetError: number | null }
export interface AttemptResult {
  score: number; stars: 1 | 2 | 3; notesCorrect: number; notesTotal: number;
  pitchAccuracy: number; tip: string; notes: NoteResult[];
}

/** Octave-agnostic distance in semitones */
const pcDist = (a: number, b: number) => { const d = (((a - b) % 12) + 12) % 12; return Math.min(d, 12 - d); };

/**
 * Scores a short "hear it, sing it back" attempt.
 * Feedback is on exactly four things: swara accuracy, pitch (cents), steadiness, timing.
 */
export function scoreAttempt(target: string[], frames: PitchFrame[], beatSec: number, system: System = 'hindustani', deviation = 45): AttemptResult {
  const tolerance = clampDeviation(deviation);
  const segs = segmentNotes(frames, Math.min(0.15, beatSec * 0.4)).map(s => {
    const settled = frames.filter(f => f.t >= s.start + 0.12 && f.t < s.end && f.c !== null).map(f => f.c!);
    const cents = settled.length ? settled : s.cents;
    return { ...s, cents, median: median(cents), semitone: Math.round(median(cents) / 100) };
  });
  // Merge repeated notes the singer held across (S S) only when the target repeats too — keep simple: greedy in-order match.
  const notes: NoteResult[] = [];
  let j = 0;
  const firstOnset = segs[0]?.start ?? 0;
  for (let i = 0; i < target.length; i++) {
    const want = parseSwara(target[i]).semitone;
    // look ahead up to 2 segments for the best match
    let best = -1, bestD = 99;
    for (let k = j; k < Math.min(segs.length, j + 3); k++) {
      const d = pcDist(segs[k].semitone, want);
      if (d < bestD) { bestD = d; best = k; }
      if (d === 0) break;
    }
    if (best === -1) { notes.push({ target: target[i], sung: null, correct: false, centsOff: null, steadiness: null, onsetError: null }); continue; }
    const s = segs[best];
    j = best + 1;
    const wantCents = want * 100;
    let off = s.median - wantCents;
    off = ((off % 1200) + 1800) % 1200 - 600; // octave fold to ±600
    const correct = Math.abs(off) <= tolerance;
    notes.push({
      target: target[i], sung: tokenForPitchClass(s.semitone), correct,
      centsOff: Math.round(off),
      steadiness: s.cents.length >= 3 ? Math.round(std(s.cents)) : 0,
      onsetError: Math.round(((s.start - firstOnset) / beatSec - i) * 100) / 100,
    });
  }
  const total = target.length;
  const correct = notes.filter((n) => n.correct).length;
  const offs = notes.filter((n) => n.centsOff !== null).map((n) => Math.abs(n.centsOff!));
  const pitchAccuracy = offs.length ? Math.round(offs.reduce((sum, off) => sum + Math.max(0, 100 - Math.max(0, off - tolerance) * 2), 0) / offs.length) : 0;
  const stds = notes.filter((n) => n.steadiness !== null).map((n) => n.steadiness!);
  const avgStd = stds.length ? stds.reduce((a, b) => a + b, 0) / stds.length : 40;
  const steadyScore = Math.max(0, 100 - Math.max(0, avgStd - 25) * 2.5);
  const timings = notes.filter((n) => n.onsetError !== null).map((n) => Math.abs(n.onsetError!));
  const avgTiming = timings.length ? timings.reduce((a, b) => a + b, 0) / timings.length : 1;
  const timingScore = Math.max(0, 100 - avgTiming * 100);
  const noteScore = (correct / total) * 100;
  const score = Math.round(noteScore * 0.5 + pitchAccuracy * 0.25 + steadyScore * 0.15 + timingScore * 0.1);
  const stars: 1 | 2 | 3 = score >= 80 ? 3 : score >= 55 ? 2 : 1;
  return { score, stars, notesCorrect: correct, notesTotal: total, pitchAccuracy, notes, tip: pickTip(notes, segs.length, avgTiming, system, tolerance) };
}

function pickTip(notes: NoteResult[], segCount: number, avgTiming: number, system: System, tolerance: number): string {
  if (segCount === 0) return "We couldn't hear you yet. Hold the phone a little closer and sing a bit louder.";
  const missed = notes.find((n) => !n.correct && (n.centsOff === null || Math.abs(n.centsOff) >= 100));
  if (missed) {
    const name = swaraLabel(missed.target, system);
    if (missed.sung === null) return `We didn't hear your ${name}. Take a breath and give it a full beat.`;
    return `That ${name} sounded more like ${swaraLabel(missed.sung, system)}. Listen once more, then try just that note.`;
  }
  const worstPitch = [...notes].filter((n) => n.centsOff !== null).sort((a, b) => Math.abs(b.centsOff!) - Math.abs(a.centsOff!))[0];
  if (worstPitch && Math.abs(worstPitch.centsOff!) > tolerance) {
    const name = swaraLabel(worstPitch.target, system);
    return worstPitch.centsOff! < 0
      ? `Your ${name} was a little flat — try a touch higher.`
      : `Your ${name} was a little sharp — try a touch lower.`;
  }
  const shaky = [...notes].filter((n) => n.steadiness !== null).sort((a, b) => b.steadiness! - a.steadiness!)[0];
  if (shaky && shaky.steadiness! > Math.max(30, tolerance)) return `Try to hold your ${swaraLabel(shaky.target, system)} comfortably around its centre.`;
  if (avgTiming > 0.35) return 'Lovely notes! Now try to move to the next note right on the beat.';
  return 'Beautiful! Every note was in place. Try it a little faster next time.';
}

// ---------- Advanced: alaap / free singing ----------

export interface AlaapReport {
  durationSec: number;
  voicedSec: number;
  inRaagPct: number;
  histogram: { token: string; seconds: number; inRaag: boolean }[];
  outOfRaag: { at: number; token: string; seconds: number }[];
  vadiPct: number; samvadiPct: number; vadiRank: number;
  pakadUsed: boolean; pakadPartial: number;
  holds: { at: number; token: string; seconds: number; wobble: number }[];
  glides: { at: number; from: string; to: string; seconds: number; smooth: boolean }[];
  focus: { at: number; text: string }[];
}

export function analyseAlaap(frames: PitchFrame[], raag: Raag, system: System = 'hindustani', deviation = 45): AlaapReport {
  const allowed = raagPitchClasses(raag);
  const segs = segmentNotes(frames, 0.2).map(s => {
    const pc = ((s.semitone % 12) + 12) % 12;
    if (allowed.has(pc)) return s;
    const near = [...allowed].map(p => ({ p, d: Math.abs(((s.median - p * 100) % 1200 + 1800) % 1200 - 600) })).sort((a,b) => a.d - b.d)[0];
    return near && near.d <= clampDeviation(deviation) ? { ...s, semitone: near.p } : s;
  });
  const dt = frames.length > 1 ? frames[1].t - frames[0].t : 0.05;
  const voicedSec = frames.filter((f) => f.c !== null).length * dt;
  const byPc = new Map<number, number>();
  let stableTotal = 0, stableIn = 0;
  for (const s of segs) {
    const pc = ((s.semitone % 12) + 12) % 12;
    const d = s.end - s.start;
    byPc.set(pc, (byPc.get(pc) ?? 0) + d);
    stableTotal += d;
    if (allowed.has(pc)) stableIn += d;
  }
  const histogram = Array.from({ length: 12 }, (_, pc) => ({ token: tokenForPitchClass(pc), seconds: Math.round((byPc.get(pc) ?? 0) * 10) / 10, inRaag: allowed.has(pc) }))
    .filter((h) => h.inRaag || h.seconds > 0);
  // Out-of-raag touches: held ≥ 0.25s on a note the raag doesn't use. Merge touches within 1s.
  const outOfRaag: AlaapReport['outOfRaag'] = [];
  for (const s of segs) {
    const pc = ((s.semitone % 12) + 12) % 12;
    if (allowed.has(pc) || s.end - s.start < 0.25) continue;
    const last = outOfRaag[outOfRaag.length - 1];
    const tok = tokenForPitchClass(pc);
    if (last && last.token === tok && s.start - (last.at + last.seconds) < 1) { last.seconds = Math.round((s.end - last.at) * 10) / 10; continue; }
    outOfRaag.push({ at: Math.round(s.start * 10) / 10, token: tok, seconds: Math.round((s.end - s.start) * 10) / 10 });
  }
  const vadiPc = parseSwara(raag.vadi).semitone % 12;
  const samPc = parseSwara(raag.samvadi).semitone % 12;
  const pct = (pc: number) => (stableTotal ? Math.round(((byPc.get(pc) ?? 0) / stableTotal) * 100) : 0);
  const ranking = [...byPc.entries()].sort((a, b) => b[1] - a[1]).map(([pc]) => pc);
  const vadiRank = ranking.indexOf(vadiPc) + 1 || 12;
  // Pakad: look for the pakad's note sequence (octave-less, repeated notes collapsed) inside the sung sequence
  const collapse = (a: number[]) => a.filter((x, i) => i === 0 || x !== a[i - 1]);
  const sung = collapse(segs.map((s) => ((s.semitone % 12) + 12) % 12));
  const pak = collapse(raag.pakad.map((t) => parseSwara(t).semitone % 12));
  let bestRun = 0;
  for (let i = 0; i < sung.length; i++) {
    let k = 0;
    while (k < pak.length && sung[i + k] === pak[k]) k++;
    bestRun = Math.max(bestRun, k);
  }
  const holds = segs.filter((s) => s.end - s.start >= 1.5).map((s) => ({
    at: Math.round(s.start * 10) / 10, token: tokenForPitchClass(s.semitone), seconds: Math.round((s.end - s.start) * 10) / 10, wobble: Math.round(std(s.cents)),
  }));
  // Glides: voiced gaps between two held notes ≥ 2 semitones apart
  const glides: AlaapReport['glides'] = [];
  for (let i = 0; i + 1 < segs.length; i++) {
    const a = segs[i], b = segs[i + 1];
    if (Math.abs(b.semitone - a.semitone) < 2) continue;
    const between = frames.filter((f) => f.t >= a.end && f.t < b.start);
    if (between.length < 2 || between.some((f) => f.c === null)) continue;
    const dir = Math.sign(b.median - a.median);
    let reversals = 0;
    for (let k = 1; k < between.length; k++) if (Math.sign(between[k].c! - between[k - 1].c!) === -dir && Math.abs(between[k].c! - between[k - 1].c!) > 15) reversals++;
    glides.push({ at: Math.round(a.end * 10) / 10, from: tokenForPitchClass(a.semitone), to: tokenForPitchClass(b.semitone), seconds: Math.round((b.start - a.end) * 10) / 10, smooth: reversals === 0 });
  }
  const focus: AlaapReport['focus'] = [];
  const worstOut = [...outOfRaag].sort((a, b) => b.seconds - a.seconds)[0];
  if (worstOut) focus.push({ at: worstOut.at, text: `You touched ${swaraLabel(worstOut.token, system)}, which ${raag.name} doesn't use.` });
  const shakyHold = [...holds].sort((a, b) => b.wobble - a.wobble)[0];
  if (shakyHold && shakyHold.wobble > Math.max(30, clampDeviation(deviation))) focus.push({ at: shakyHold.at, text: `Your long ${swaraLabel(shakyHold.token, system)} wavered. Try resting comfortably around its centre.` });
  const shakyGlide = glides.find((g) => !g.smooth);
  if (focus.length < 2 && shakyGlide) focus.push({ at: shakyGlide.at, text: `The slide from ${swaraLabel(shakyGlide.from, system)} to ${swaraLabel(shakyGlide.to, system)} went back and forth. Try one smooth meend.` });
  if (system === 'hindustani' && focus.length < 2 && vadiRank > 3) focus.push({ at: 0, text: `Give ${swaraLabel(raag.vadi, system)} (the vadi) more time — rest on it.` });
  return {
    durationSec: Math.round((frames[frames.length - 1]?.t ?? 0) * 10) / 10,
    voicedSec: Math.round(voicedSec * 10) / 10,
    inRaagPct: stableTotal ? Math.round((stableIn / stableTotal) * 100) : 0,
    histogram, outOfRaag, vadiPct: pct(vadiPc), samvadiPct: pct(samPc), vadiRank,
    pakadUsed: bestRun >= pak.length, pakadPartial: Math.round((bestRun / pak.length) * 100),
    holds, glides, focus: focus.slice(0, 2),
  };
}

// ---------- Bandish: taal alignment ----------

export interface TaalReport {
  cycles: { cycle: number; at: number; samHit: boolean; samOffsetBeats: number | null; drift: number }[];
  samHitPct: number;
  driftMoments: { at: number; text: string }[];
  mukhda: { expectedBeat: number; startedBeat: number | null };
  antara: { tappedAt: number; beat: number } | null;
}

/** beatTimes: seconds (relative to recording start) of each beat; beatsPerCycle e.g. 16. */
export function analyseTaal(frames: PitchFrame[], firstBeat: number, beatSec: number, beatsPerCycle: number, mukhdaBeat: number, antaraTap: number | null): TaalReport {
  const segs = segmentNotes(frames, 0.12);
  const onsets = segs.map((s) => s.start);
  const end = frames[frames.length - 1]?.t ?? 0;
  const cycleSec = beatSec * beatsPerCycle;
  const cycles: TaalReport['cycles'] = [];
  for (let c = 0; firstBeat + c * cycleSec < end; c++) {
    const samT = firstBeat + c * cycleSec;
    const near = onsets.filter((o) => Math.abs(o - samT) <= beatSec * 0.5);
    // also count a note already held through sam that started within half a beat
    const best = near.sort((a, b) => Math.abs(a - samT) - Math.abs(b - samT))[0];
    const inCycle = onsets.filter((o) => o >= samT && o < samT + cycleSec);
    const offs = inCycle.map((o) => { const x = (o - firstBeat) / beatSec; return Math.abs(x - Math.round(x)); });
    const drift = offs.length ? Math.round((offs.reduce((a, b) => a + b, 0) / offs.length) * 100) / 100 : 0;
    cycles.push({ cycle: c + 1, at: Math.round(samT * 10) / 10, samHit: best !== undefined && Math.abs(best - samT) <= beatSec * 0.25, samOffsetBeats: best !== undefined ? Math.round(((best - samT) / beatSec) * 100) / 100 : null, drift });
  }
  const sung = cycles.filter((c) => c.samOffsetBeats !== null || c.drift > 0);
  const samHitPct = sung.length ? Math.round((sung.filter((c) => c.samHit).length / sung.length) * 100) : 0;
  const driftMoments = cycles.filter((c) => c.drift > 0.3).map((c) => ({ at: c.at, text: `Cycle ${c.cycle}: notes landed between beats — you drifted off the theka.` }));
  const firstOnset = onsets.find((o) => o >= firstBeat - beatSec);
  const startedBeat = firstOnset !== undefined ? (((Math.round((firstOnset - firstBeat) / beatSec) % beatsPerCycle) + beatsPerCycle) % beatsPerCycle) + 1 : null;
  const antara = antaraTap !== null ? { tappedAt: Math.round(antaraTap * 10) / 10, beat: (((Math.round((antaraTap - firstBeat) / beatSec) % beatsPerCycle) + beatsPerCycle) % beatsPerCycle) + 1 } : null;
  return { cycles, samHitPct, driftMoments, mukhda: { expectedBeat: mukhdaBeat, startedBeat }, antara };
}

// ---------- Imitate: compare two contours with DTW ----------

export interface CompareResult { path: [number, number][]; divergences: { start: number; end: number; avgCents: number }[]; matchPct: number }

export function compareContours(ref: PitchFrame[], you: PitchFrame[], thresholdCents = 30, minSec = 0.5): CompareResult {
  // Bound DTW memory for long takes while keeping the original frame indexes in the returned path.
  const sample = (frames: PitchFrame[]) => { const voiced = frames.map((f, index) => ({ f, index })).filter(({ f }) => f.c !== null); const step = Math.max(1, Math.ceil(voiced.length / 800)); return voiced.filter((_, i) => i % step === 0 || i === voiced.length - 1); };
  const ar = sample(ref), br = sample(you);
  const a = ar.map(x => x.f), b = br.map(x => x.f);
  const n = a.length, m = b.length;
  if (!n || !m) return { path: [], divergences: [], matchPct: 0 };
  const band = Math.max(20, Math.floor(Math.max(n, m) * 0.3));
  const INF = 1e12;
  const D = new Float64Array((n + 1) * (m + 1)).fill(INF);
  const idx = (i: number, j: number) => i * (m + 1) + j;
  D[0] = 0;
  // fold octave: the student may sing an octave apart from the teacher
  const dist = (x: number, y: number) => { let d = (x - y) % 1200; if (d > 600) d -= 1200; if (d < -600) d += 1200; return Math.abs(d); };
  for (let i = 1; i <= n; i++) {
    const jc = Math.round((i * m) / n);
    for (let j = Math.max(1, jc - band); j <= Math.min(m, jc + band); j++) {
      const c = dist(a[i - 1].c!, b[j - 1].c!);
      D[idx(i, j)] = c + Math.min(D[idx(i - 1, j)], D[idx(i, j - 1)], D[idx(i - 1, j - 1)]);
    }
  }
  const path: [number, number][] = [];
  let i = n, j = m;
  while (i > 0 && j > 0) {
    path.push([i - 1, j - 1]);
    const diag = D[idx(i - 1, j - 1)], up = D[idx(i - 1, j)], left = D[idx(i, j - 1)];
    if (diag <= up && diag <= left) { i--; j--; } else if (up < left) i--; else j--;
  }
  path.reverse();
  const divergences: CompareResult['divergences'] = [];
  let runStart: number | null = null; let runSum = 0; let runN = 0; let good = 0;
  const flush = (endT: number) => {
    if (runStart !== null && endT - runStart >= minSec) divergences.push({ start: runStart, end: endT, avgCents: Math.round(runSum / runN) });
    runStart = null; runSum = 0; runN = 0;
  };
  for (const [pi, pj] of path) {
    const d = dist(a[pi].c!, b[pj].c!);
    if (d > thresholdCents) { if (runStart === null) runStart = b[pj].t; runSum += d; runN++; }
    else { good++; flush(b[pj].t); }
  }
  flush(b[m - 1].t);
  return { path: path.map(([i,j]) => [ar[i].index, br[j].index] as [number,number]), divergences, matchPct: Math.round((good / path.length) * 100) };
}

/** Compress a contour for storage: [t, c] pairs, rounded. */
export function packContour(frames: PitchFrame[]): [number, number | null][] {
  return frames.map((f) => [Math.round(f.t * 20) / 20, f.c]);
}
export function unpackContour(data: unknown): PitchFrame[] {
  if (!Array.isArray(data)) return [];
  return data.map((p) => (Array.isArray(p) ? { t: Number(p[0]), c: p[1] === null ? null : Number(p[1]) } : { t: 0, c: null }));
}
