import { describe, it, expect } from "vitest";
import { scoreAttempt, analyseAlaap, analyseTaal, compareContours } from "@/lib/practice/analysis";
import { getRaag } from "@/lib/music/raags";
import { detectPitch } from "@/lib/audio/pitch";
import type { PitchFrame } from "@/lib/audio/mic";

const FPS = 20;
/** Build frames: each [cents|null, seconds] */
function line(parts: [number | null, number][]): PitchFrame[] {
  const out: PitchFrame[] = []; let t = 0;
  for (const [c, s] of parts) for (let i = 0; i < Math.round(s * FPS); i++) { out.push({ t: Math.round(t * 100) / 100, c }); t += 1 / FPS; }
  return out;
}

describe("beginner feedback", () => {
  const target = ["S", "R", "G", "M"];
  it("all notes right gives 3 stars and praise", () => {
    const r = scoreAttempt(target, line([[0, 0.9], [200, 0.9], [400, 0.9], [600, 0.9]]), 0.9);
    expect(r.notesCorrect).toBe(4);
    expect(r.stars).toBe(3);
  });
  it("a flat Ga gives the 'a little flat' tip", () => {
    const r = scoreAttempt(target, line([[0, 0.9], [200, 0.9], [355, 0.9], [600, 0.9]]), 0.9);
    expect(r.tip).toContain("Ga was a little flat");
  });
  it("a wrong swara is named in the tip", () => {
    const r = scoreAttempt(target, line([[0, 0.9], [200, 0.9], [300, 0.9], [600, 0.9]]), 0.9);
    expect(r.notesCorrect).toBe(3);
    expect(r.tip).toContain("Ga");
  });
  it("singing an octave higher still counts", () => {
    const r = scoreAttempt(target, line([[1200, 0.9], [1400, 0.9], [1600, 0.9], [1800, 0.9]]), 0.9);
    expect(r.notesCorrect).toBe(4);
  });
  it("silence gives 1 star and a 'couldn't hear you' tip", () => {
    const r = scoreAttempt(target, line([[null, 3]]), 0.9);
    expect(r.stars).toBe(1);
    expect(r.tip).toMatch(/couldn't hear/);
  });
});

describe("alaap report", () => {
  it("flags komal Ga in Yaman with its timestamp and gives no single score", () => {
    const yaman = getRaag("yaman")!;
    const frames = line([[400, 3], [600, 2], [300, 1], [1100, 3], [700, 2], [300, 0.6], [400, 3]]);
    const r = analyseAlaap(frames, yaman);
    expect(r.outOfRaag.length).toBe(2);
    expect(r.outOfRaag[0].token).toBe("g");
    expect(r.outOfRaag[0].at).toBeCloseTo(5, 0);
    expect(r.inRaagPct).toBeLessThan(100);
    expect(r).not.toHaveProperty("score");
  });
});

describe("taal check", () => {
  it("detects landing on sam", () => {
    const beat = 0.5; // 120 bpm, 4-beat toy cycle
    const frames = line([[null, 1], [0, 1.9], [null, 0.1], [200, 1.9], [null, 0.1]]);
    const r = analyseTaal(frames, 1, beat, 4, 1, null);
    expect(r.cycles[0].samHit).toBe(true);
    expect(r.cycles[1].samHit).toBe(true);
  });
});

describe("imitate teacher", () => {
  it("highlights a 30+ cent divergence longer than half a second", () => {
    const ref = line([[0, 1], [400, 1], [700, 1]]);
    const you = line([[0, 1.2], [460, 1.2], [700, 1.2]]); // slower and Ga sharp by 60c
    const r = compareContours(ref, you);
    expect(r.divergences.length).toBe(1);
    expect(r.divergences[0].avgCents).toBeGreaterThan(30);
  });
});

describe("pitch detection", () => {
  it("finds 220 Hz in a sine wave", () => {
    const sr = 44100; const buf = new Float32Array(2048);
    for (let i = 0; i < buf.length; i++) buf[i] = Math.sin((2 * Math.PI * 220 * i) / sr);
    expect(detectPitch(buf, sr)!).toBeCloseTo(220, 0);
  });
});
