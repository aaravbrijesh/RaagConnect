import { useEffect, useRef, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import Nav from '@/components/Nav';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import DeviationControl from '@/components/practice/DeviationControl';
import PitchGraph from '@/components/practice/PitchGraph';
import AlaapReportView, { fmt } from '@/components/practice/AlaapReportView';
import { supabase } from '@/integrations/supabase/client';
import { usePracticeSettings } from '@/hooks/usePracticeSettings';
import { useTanpura } from '@/hooks/useTanpura';
import { useAuth } from '@/contexts/AuthContext';
import { usePracticeClass } from '@/hooks/usePracticeClass';
import PracticeClassPicker from '@/components/practice/PracticeClassPicker';
import { getRaag, raagPitchClasses } from '@/lib/music/raags';
import { getTaal, LAYA_LABEL } from '@/lib/music/taals';
import { TablaPlayer, loadTablaSamples } from '@/lib/audio/tabla';
import { MicSession, type PitchFrame } from '@/lib/audio/mic';
import { analyseAlaap, analyseTaal, packContour, type AlaapReport, type TaalReport } from '@/lib/practice/analysis';
import { saveAttempt, uploadPracticeAudio } from '@/lib/practice/save';
import { SA_OPTIONS, type SaName } from '@/lib/music/swaras';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft, Mic, Play, Square } from 'lucide-react';

type Section = 'whole' | 'sthayi' | 'antara';

export default function BandishPractice() {
  const { id } = useParams();
  const [params] = useSearchParams();
  const [s, update] = usePracticeSettings();
  const { user } = useAuth();
  const { classes, classId, setClassId, locked } = usePracticeClass(user?.id, params.get('assignment'));
  const { data: b, isLoading } = useQuery({
    queryKey: ['bandish', id], enabled: !!id,
    queryFn: async () => { const { data, error } = await supabase.from('bandishes').select('*').eq('id', id!).maybeSingle(); if (error) throw error; return data; },
  });
  const raag = getRaag(b?.raag) ?? getRaag('yaman')!;
  const taal = getTaal(b?.taal ?? 'teentaal');
  const tanpura = useTanpura({ ...s, raag: raag.slug });
  const [bpm, setBpm] = useState(160);
  useEffect(() => { if (b) setBpm(b.tempo_bpm); }, [b]);
  const [section, setSection] = useState<Section>('whole');
  const [beat, setBeat] = useState(0);
  const [tablaOn, setTablaOn] = useState(false);
  const [recording, setRecording] = useState(false);
  const [frames, setFrames] = useState<PitchFrame[]>([]);
  const [taalReport, setTaalReport] = useState<TaalReport | null>(null);
  const [raagReport, setRaagReport] = useState<AlaapReport | null>(null);
  const [share, setShare] = useState(false);
  const [blobUrl, setBlobUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const inClass = (classes?.length ?? 0) > 0;
  useEffect(() => { setShare(inClass && s.level === 'advanced'); }, [inClass, s.level]);
  const tabla = useRef<TablaPlayer | null>(null);
  const mic = useRef<MicSession | null>(null);
  const antaraAt = useRef<number | null>(null);
  const audio = useRef<HTMLAudioElement>(null);
  useEffect(() => { void loadTablaSamples().catch(() => setError('Tabla sounds could not load. Check your connection.')); return () => { tabla.current?.stop(); void mic.current?.stop(); }; }, []);
  useEffect(() => { tabla.current?.setBpm(bpm); }, [bpm]);

  useEffect(() => () => { if (blobUrl) URL.revokeObjectURL(blobUrl); }, [blobUrl]);
  const startTabla = async () => {
    const t = new TablaPlayer(taal, bpm);
    t.onBeat = (n) => setBeat(n);
    tabla.current = t;
    await t.start();
    setTablaOn(true);
  };
  const stopTabla = () => { tabla.current?.stop(); setTablaOn(false); setBeat(0); };

  const record = async () => {
    setError(null); setTaalReport(null); setRaagReport(null); setFrames([]); setBlobUrl(null); antaraAt.current = null;
    const live: PitchFrame[] = [];
    const session = new MicSession(s.sa, (f) => { live.push(f); if (live.length % 4 === 0) setFrames(live.slice()); if (f.t >= 300) void stop(); });
    try { await session.start({ record: true }); } catch { setError('Please allow the microphone so we can hear you sing.'); return; }
    mic.current = session;
    if (!tanpura.playing) await tanpura.start();
    stopTabla();
    await startTabla();
    setRecording(true);
  };
  const markAntara = () => { const m = mic.current; if (m) antaraAt.current = m.frames[m.frames.length - 1]?.t ?? null; };
  const stop = async () => {
    const session = mic.current; if (!session || !tabla.current) return;
    const firstBeat = tabla.current.startTime - session.startedAt;
    const beatSec = 60 / tabla.current.bpm;
    mic.current = null; setRecording(false);
    const blob = await session.stop();
    stopTabla(); tanpura.stop();
    const fs = session.frames; setFrames(fs);
    if (blob) setBlobUrl(URL.createObjectURL(blob));
    const tr = analyseTaal(fs, firstBeat, beatSec, taal.beats, b?.mukhda_beat ?? 1, antaraAt.current);
    const rr = analyseAlaap(fs, raag, s.system, s.deviation);
    setTaalReport(tr); setRaagReport(rr);
    if (!user) return;
    void saveAttempt(user.id, { raag: raag.slug, system: s.system, exercise: 'bandish', level: s.level, sa: s.sa, score: null, details: { bandish_id: id, samHitPct: tr.samHitPct, inRaagPct: rr.inRaagPct } as never, assignment_id: params.get('assignment') });
    const path = share && inClass && blob ? await uploadPracticeAudio(user.id, blob) : null;
    if (share && blob && !path) { setError("Audio could not upload. Your teacher has not received this recording."); return; }
    const { error: saveError } = await supabase.from('practice_recordings').insert({
      user_id: user.id, raag: raag.slug, exercise: 'bandish', sa: s.sa, duration_sec: rr.durationSec, contour: packContour(fs) as never,
      summary: { ...rr, taal: tr, bandish_id: id, bandish_title: b?.title } as never, audio_path: path, shared_with_teacher: share && inClass,
      class_id: share && inClass ? classId : null, assignment_id: params.get('assignment'),
    });
    if (saveError) setError('Could not save this recording. Please try again online.');
    else if (share && inClass) setError('Sent to your teacher. Find feedback in My class.');
  };
  const seek = (t: number) => { if (audio.current) { audio.current.currentTime = t; void audio.current.play(); } };

  if (isLoading) return <div className="min-h-screen bg-background"><Nav /><p className="p-8 text-muted-foreground">Loading…</p></div>;
  if (!b) return <div className="min-h-screen bg-background"><Nav /><div className="p-8 space-y-2"><p>We couldn't find that bandish.</p><Link className="underline" to="/bandishes">Back to the library</Link></div></div>;

  const showSthayi = section !== 'antara';
  const showAntara = section !== 'sthayi';
  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <main className="container mx-auto max-w-4xl px-4 py-6 space-y-5">
        <Link to="/bandishes" className="inline-flex items-center gap-1 text-sm text-muted-foreground"><ArrowLeft className="h-4 w-4" /> Bandish Library</Link>
        <header className="space-y-1">
          <div className="flex flex-wrap items-center gap-2"><h1 className="text-3xl font-bold">{b.title}</h1>{b.is_sample && <Badge variant="secondary">Sample — needs expert verification</Badge>}</div>
          <p className="text-muted-foreground">{raag.name} · {taal.name} ({taal.beats} beats) · {LAYA_LABEL[b.laya] ?? b.laya} · {b.khayal_type === 'bada' ? 'Bada khayal' : 'Chota khayal'} · mukhda on beat {b.mukhda_beat}</p>
        </header>

        <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Loop">
          {(['whole', 'sthayi', 'antara'] as Section[]).map((x) => (
            <button key={x} type="button" role="radio" aria-checked={section === x} onClick={() => setSection(x)} className={`h-12 rounded-xl border font-medium ${section === x ? 'bg-primary text-primary-foreground' : 'bg-card'}`}>
              {x === 'whole' ? 'Whole bandish' : x === 'sthayi' ? 'Loop sthayi' : 'Loop antara'}
            </button>
          ))}
        </div>

        <section className="rounded-2xl border bg-card p-5 space-y-4">
          {showSthayi && <div><h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">Sthayi</h2><p className="text-xl leading-relaxed">{b.sthayi_devanagari || '—'}</p><p className="text-muted-foreground italic">{b.sthayi_translit}</p></div>}
          {showAntara && <div><h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">Antara</h2><p className="text-xl leading-relaxed">{b.antara_devanagari || 'Your teacher can add the antara.'}</p><p className="text-muted-foreground italic">{b.antara_translit}</p></div>}
          {b.notes && <p className="text-sm text-muted-foreground">{b.notes}</p>}
        </section>

        <section className="rounded-2xl border bg-card p-5 space-y-3">
          <h2 className="font-semibold">Theka</h2>
          <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-8">
            {taal.theka.map((strokes, i) => (
              <div key={i} className={`rounded-lg border p-2 text-center text-sm ${beat === i + 1 ? 'bg-primary text-primary-foreground' : taal.vibhag.includes(i + 1) ? 'bg-secondary' : ''}`}>
                <div className="text-[10px] opacity-70">{i === 0 ? 'Sam ✕' : taal.khali.includes(i + 1) ? 'Khali ○' : i + 1}</div>
                {strokes.join('')}
              </div>
            ))}
          </div>
          <div className="space-y-2"><Label>Tabla tempo: {bpm} bpm</Label><Slider aria-label="Tabla tempo" disabled={recording} value={[bpm]} min={20} max={400} step={2} onValueChange={([v]) => setBpm(v)} /></div>
          <DeviationControl s={s} update={update} disabled={recording} />
          <div className="flex flex-wrap items-center gap-3">
            {tablaOn && !recording ? <Button variant="outline" onClick={stopTabla} className="gap-2"><Square className="h-4 w-4" /> Stop tabla</Button> : !recording && <Button variant="outline" onClick={startTabla} className="gap-2"><Play className="h-4 w-4" /> Play tabla</Button>}
            <Button variant={tanpura.playing ? 'default' : 'outline'} onClick={tanpura.toggle}>Tanpura {tanpura.playing ? 'on' : 'off'}</Button>
            <Select value={s.sa} onValueChange={(v) => update({ sa: v as SaName })}><SelectTrigger className="w-24" aria-label="Sa"><SelectValue /></SelectTrigger><SelectContent>{SA_OPTIONS.map((n) => <SelectItem key={n} value={n}>Sa {n}</SelectItem>)}</SelectContent></Select>
          </div>
          <p className="text-xs text-muted-foreground">Real tabla recordings. Slowing down the theka never changes its pitch.</p>
        </section>

        <div className="flex flex-wrap items-center gap-3">
          {recording ? (<>
            <Button size="lg" className="h-16 px-8 text-lg gap-2" onClick={stop}><Square className="h-5 w-5" /> Stop</Button>
            <Button size="lg" variant="outline" className="h-16 px-6" onClick={markAntara}>Starting antara now</Button>
          </>) : (
            <Button size="lg" className="h-16 px-8 text-lg gap-2" onClick={record}><Mic className="h-6 w-6" /> Sing with tabla</Button>
          )}
          {inClass && !recording && <div className="flex items-center gap-2"><Switch id="share-b" checked={share} onCheckedChange={setShare} /><Label htmlFor="share-b">Save this bandish for my teacher</Label></div>}
        </div>
        {inClass && <PracticeClassPicker classes={classes} classId={classId} setClassId={setClassId} disabled={recording || locked} />}
        {error && <p role="status">{error}</p>}

        <PitchGraph deviation={s.deviation} frames={frames} allowed={raagPitchClasses(raag)} system={s.system} follow={recording} windowSec={recording ? 10 : undefined}
          marks={taalReport?.cycles.map((c) => ({ at: c.at, label: c.samHit ? '✕' : '✕?' }))} onSeek={blobUrl ? seek : undefined} />
        {blobUrl && <audio ref={audio} src={blobUrl} controls className="w-full" />}

        {taalReport && (
          <section className="rounded-2xl border bg-card p-5 space-y-2">
            <h2 className="text-xl font-semibold">Taal</h2>
            <p>You landed on sam in {taalReport.samHitPct}% of cycles.</p>
            <p>Mukhda: {taalReport.mukhda.startedBeat ? `you started on beat ${taalReport.mukhda.startedBeat}; this bandish's mukhda starts on beat ${taalReport.mukhda.expectedBeat}.` : 'we didn\'t hear you start.'}</p>
            {taalReport.antara && <p>Antara: you moved to the antara at <button className="underline font-mono" onClick={() => seek(taalReport.antara!.tappedAt)}>{fmt(taalReport.antara.tappedAt)}</button>, on beat {taalReport.antara.beat}.</p>}
            {taalReport.driftMoments.slice(0, 5).map((d, i) => <p key={i}><button className="underline font-mono" onClick={() => seek(d.at)}>{fmt(d.at)}</button> — {d.text}</p>)}
            {taalReport.cycles.filter((c) => !c.samHit && c.samOffsetBeats !== null).slice(0, 5).map((c) => <p key={c.cycle}><button className="underline font-mono" onClick={() => seek(c.at)}>{fmt(c.at)}</button> — Cycle {c.cycle}: you were {Math.abs(c.samOffsetBeats!)} beat {c.samOffsetBeats! < 0 ? 'early' : 'late'} for sam.</p>)}
          </section>
        )}
        {raagReport && <AlaapReportView deviation={s.deviation} r={raagReport} raag={raag} system={s.system} onSeek={blobUrl ? seek : undefined} />}
      </main>
    </div>
  );
}
