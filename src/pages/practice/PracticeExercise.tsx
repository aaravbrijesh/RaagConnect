import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import Nav from '@/components/Nav';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import PitchGraph from '@/components/practice/PitchGraph';
import PracticeControls from '@/components/practice/PracticeControls';
import TempoControl from '@/components/practice/TempoControl';
import DeviationControl from '@/components/practice/DeviationControl';
import { secondsPerBeat, systemForRaag } from '@/lib/practice/settings';
import Stars from '@/components/practice/Stars';
import { usePracticeSettings } from '@/hooks/usePracticeSettings';
import { useTanpura } from '@/hooks/useTanpura';
import { buildSequence, EXERCISES, type ExerciseId } from '@/lib/music/exercises';
import { getRaag, raagDisplayName, raagPitchClasses } from '@/lib/music/raags';
import { parseSwara, swaraLabel } from '@/lib/music/swaras';
import { startMetronome } from '@/lib/audio/metronome';
import { playPhrase } from '@/lib/audio/notePlayer';
import { MicSession, type PitchFrame } from '@/lib/audio/mic';
import { scoreAttempt, compareContours, packContour, type AttemptResult } from '@/lib/practice/analysis';
import { saveAttempt, uploadPracticeAudio } from '@/lib/practice/save';
import { useAuth } from '@/contexts/AuthContext';
import { usePracticeClass } from '@/hooks/usePracticeClass';
import PracticeClassPicker from '@/components/practice/PracticeClassPicker';
import { supabase } from '@/integrations/supabase/client';
import { ArrowLeft, Mic, Play, Repeat, Square, RotateCcw } from 'lucide-react';
import NotFound from '../NotFound';
import useFullPracticeAccess from '@/hooks/useFullPracticeAccess';
import { FullPracticeGate, PracticeLoading } from '@/components/practice/PracticeAccess';
import { canUseWebPreview } from '@/lib/distribution';

const VALID: ExerciseId[] = ['listen-repeat', 'sargam', 'alankar', 'phrase', 'pakad-drill'];
type Phase = 'idle' | 'listening' | 'ready' | 'singing' | 'result';

export default function PracticeExercise() {
  const { exercise } = useParams();
  const [params] = useSearchParams();
  const [s, update] = usePracticeSettings();
  const tanpura = useTanpura(s);
  const { user } = useAuth();
  const { classes, classId, setClassId, locked } = usePracticeClass(user?.id, params.get('assignment'));
  useEffect(() => { const r = params.get('raag'); if (r && getRaag(r) && r !== s.raag) update({ raag: r, system: systemForRaag(r, s.system) }); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const raag = getRaag(s.raag) ?? getRaag('yaman')!;
  const ex = exercise as ExerciseId;
  const seq = useMemo(() => (VALID.includes(ex) ? buildSequence(raag, ex, s.system) : []), [raag, ex, s.system]);
  const beatSec = secondsPerBeat(s.bpm);
  const [phase, setPhase] = useState<Phase>('idle');
  const [active, setActive] = useState(-1);
  const [frames, setFrames] = useState<PitchFrame[]>([]);
  const [result, setResult] = useState<AttemptResult | null>(null);
  const [contourMatch, setContourMatch] = useState<number | null>(null);
  const [loop, setLoop] = useState(false);
  const [shareAudio, setShareAudio] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState<boolean | null>(null);
  const mic = useRef<MicSession | null>(null);
  const metronome = useRef<{ stop: () => void } | null>(null);
  const player = useRef<{ stop: () => void } | null>(null);
  const loopRef = useRef(false);
  const timer = useRef<number | null>(null);

  useEffect(() => () => { player.current?.stop(); metronome.current?.stop(); void mic.current?.stop(); if (timer.current) clearTimeout(timer.current); }, []);
  const access = useFullPracticeAccess();

  if (access.loading) return <PracticeLoading />;
  if (!access.allowed && !canUseWebPreview(exercise, window.location.search)) return <FullPracticeGate />;
  if (!VALID.includes(ex)) return <NotFound />;
  const info = EXERCISES.find((e) => e.id === ex)!;
  const title = s.system === 'carnatic' && info.carnaticTitle ? info.carnaticTitle : info.title;
  const targets: [number, number, number][] = seq.map((t, i) => [i * beatSec, (i + 1) * beatSec, parseSwara(t).semitone * 100]);
  const targetFrames: PitchFrame[] = targets.flatMap(([a, b, c]) => { const out: PitchFrame[] = []; for (let t = a; t < b - 0.08; t += 0.05) out.push({ t, c }); return out; });

  const listen = async () => {
    setError(null); setResult(null); setPhase('listening');
    if (s.tanpuraOn && !tanpura.playing) await tanpura.start();
    loopRef.current = loop;
    do {
      const p = playPhrase(seq, s.sa, beatSec, setActive, true);
      player.current = p;
      await p.done;
    } while (loopRef.current);
    setActive(-1); setPhase('ready');
  };
  const stopListening = () => { loopRef.current = false; player.current?.stop(); setActive(-1); setPhase('ready'); };

  const sing = async () => {
    setError(null); setResult(null); setFrames([]); setSaved(null);
    const live: PitchFrame[] = [];
    const session = new MicSession(s.sa, (f) => { live.push(f); if (live.length % 2 === 0) setFrames([...live]); });
    try { await session.start({ record: shareAudio }); } catch { setError('Please allow the microphone so we can hear you sing.'); return; }
    mic.current = session; metronome.current = startMetronome(beatSec); setPhase('singing');
    // stop automatically: phrase length + 2.5s of grace from the first sung note
    const total = seq.length * beatSec + 3;
    timer.current = window.setTimeout(finish, total * 1000 + 1500);
  };

  const finish = async () => {
    if (timer.current) clearTimeout(timer.current);
    const session = mic.current; if (!session) return;
    mic.current = null;
    metronome.current?.stop();
    const blob = await session.stop();
    tanpura.stop();
    const fs = session.frames;
    // align to the first voiced frame
    const first = fs.find((f) => f.c !== null)?.t ?? 0;
    const aligned = fs.filter((f) => f.t >= first - 0.1).map((f) => ({ t: Math.round((f.t - first) * 100) / 100, c: f.c }));
    setFrames(aligned);
    const r = scoreAttempt(seq, aligned, beatSec, s.system, s.deviation);
    setResult(r);
    const match = ex === 'pakad-drill' ? compareContours(targetFrames, aligned, s.deviation).matchPct : null;
    setContourMatch(match);
    setPhase('result');
    if (user) {
      const ok = await saveAttempt(user.id, {
        raag: raag.slug, system: s.system, exercise: ex, level: s.level, sa: s.sa, score: r.score, stars: r.stars,
        pitch_accuracy: r.pitchAccuracy, notes_correct: r.notesCorrect, notes_total: r.notesTotal, tip: r.tip,
        details: { notes: r.notes, contourMatch: match, deviation: s.deviation, bpm: s.bpm } as never, assignment_id: params.get('assignment'),
      });
      setSaved(ok);
      if (shareAudio && blob && classes?.[0]) {
        const path = await uploadPracticeAudio(user.id, blob);
        await supabase.from('practice_recordings').insert({
          user_id: user.id, raag: raag.slug, exercise: ex, sa: s.sa, duration_sec: aligned[aligned.length - 1]?.t ?? 0,
          contour: packContour(aligned) as never, summary: { score: r.score, tip: r.tip } as never, audio_path: path,
          shared_with_teacher: true, class_id: classId, assignment_id: params.get('assignment'),
        });
      }
    }
  };

  const noteButtons = (
    <div className="flex flex-wrap gap-2 justify-center">
      {seq.map((t, i) => (
        <button key={i} type="button" onClick={() => playPhrase([t], s.sa, 0.9)}
          className={`min-w-16 h-16 rounded-2xl border text-lg font-semibold transition ${active === i ? 'bg-success text-success-foreground scale-110' : result ? (result.notes[i]?.correct ? 'bg-success/15 border-success' : 'bg-accent/15 border-accent') : 'bg-card'}`}>
          {swaraLabel(t, s.system, true)}
        </button>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <main className="container mx-auto max-w-3xl px-4 py-6 space-y-5">
        <Link to="/practice" className="inline-flex items-center gap-1 text-sm text-muted-foreground"><ArrowLeft className="h-4 w-4" /> Practice</Link>
        <header>
          <h1 className="text-3xl font-bold">{title}</h1>
          <p className="text-muted-foreground">{raagDisplayName(raag, s.system)} · Sa = {s.sa}</p>
        </header>

        {noteButtons}

        <div className="grid gap-4 rounded-xl border bg-card p-4 sm:grid-cols-2">
          <TempoControl s={s} update={update} disabled={phase === 'singing' || phase === 'listening'} />
          <DeviationControl s={s} update={update} disabled={phase === 'singing' || phase === 'listening'} />
        </div>

        <div className="grid grid-cols-2 gap-3">
          {phase === 'listening' ? (
            <Button size="lg" variant="outline" className="h-16 text-lg gap-2" onClick={stopListening}><Square className="h-5 w-5" /> Stop</Button>
          ) : (
            <Button size="lg" variant="outline" className="h-16 text-lg gap-2" onClick={listen} disabled={phase === 'singing'}><Play className="h-6 w-6" /> Listen</Button>
          )}
          {phase === 'singing' ? (
            <Button size="lg" className="h-16 text-lg gap-2" onClick={finish}><Square className="h-5 w-5" /> I'm done</Button>
          ) : (
            <Button size="lg" className="h-16 text-lg gap-2" onClick={sing} disabled={phase === 'listening'}><Mic className="h-6 w-6" /> Sing it back</Button>
          )}
        </div>
        {(ex === 'alankar' || ex === 'sargam') && (
          <div className="flex items-center gap-2"><Switch id="loop" checked={loop} onCheckedChange={(v) => { setLoop(v); loopRef.current = v; }} /><Label htmlFor="loop" className="flex items-center gap-1"><Repeat className="h-4 w-4" /> Loop</Label></div>
        )}
        {error && <p className="text-destructive">{error}</p>}
        {phase === 'singing' && <p className="text-center text-xl font-semibold text-primary animate-pulse">Sing now…</p>}

        <PitchGraph deviation={s.deviation} frames={frames} targets={targets} allowed={raagPitchClasses(raag)} system={s.system} follow={phase === 'singing'} windowSec={phase === 'singing' ? Math.max(6, seq.length * beatSec + 1) : undefined} />

        {phase === 'result' && result && (
          <section className="rounded-2xl border bg-card p-6 text-center space-y-4" aria-live="polite">
            <Stars n={result.stars} />
            <p className="text-xl font-semibold">{result.tip}</p>
            <p className="text-sm text-muted-foreground">{result.notesCorrect} of {result.notesTotal} notes in place{contourMatch !== null ? ` · your line matched ${contourMatch}% of the phrase` : ''}</p>
            <Button size="lg" className="h-14 px-8 text-lg gap-2" onClick={sing}><RotateCcw className="h-5 w-5" /> Try again</Button>
            {!user && <p className="text-sm text-muted-foreground"><Link to="/login" className="underline">Sign in</Link> to keep your progress.</p>}
            {user && saved === false && <p className="text-sm text-muted-foreground">This attempt is waiting to sync. Reconnect or try again when your connection is back.</p>}
          </section>
        )}

        <details className="rounded-xl border bg-card p-4">
          <summary className="cursor-pointer font-medium">Raag, Sa and tanpura</summary>
          <div className="pt-4"><PracticeControls s={s} update={update} tanpura={tanpura} compact disabled={phase === 'singing' || phase === 'listening'} /></div>
        </details>
        {user && classes && classes.length > 0 && (
          <div className="flex items-center gap-2"><Switch id="share" checked={shareAudio} onCheckedChange={setShareAudio} /><Label htmlFor="share">Save my recording so my teacher can hear it</Label></div>
        )}
        {classes.length > 0 && <PracticeClassPicker classes={classes} classId={classId} setClassId={setClassId} disabled={phase === 'singing' || locked} />}
      </main>
    </div>
  );
}
