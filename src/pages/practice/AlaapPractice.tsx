import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Nav from '@/components/Nav';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import PitchGraph from '@/components/practice/PitchGraph';
import PracticeControls from '@/components/practice/PracticeControls';
import AlaapReportView, { fmt } from '@/components/practice/AlaapReportView';
import { usePracticeSettings } from '@/hooks/usePracticeSettings';
import { useTanpura } from '@/hooks/useTanpura';
import { systemForRaag } from '@/lib/practice/settings';
import { getRaag, raagDisplayName, raagPitchClasses } from '@/lib/music/raags';
import { MicSession, type PitchFrame } from '@/lib/audio/mic';
import { analyseAlaap, packContour, type AlaapReport } from '@/lib/practice/analysis';
import { saveAttempt, uploadPracticeAudio } from '@/lib/practice/save';
import { useAuth } from '@/contexts/AuthContext';
import { usePracticeClass } from '@/hooks/usePracticeClass';
import PracticeClassPicker from '@/components/practice/PracticeClassPicker';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { ArrowLeft, Mic, Square, Send } from 'lucide-react';

const MAX_SEC = 300;

export default function AlaapPractice() {
  const [params] = useSearchParams();
  const [s, update] = usePracticeSettings();
  const tanpura = useTanpura(s);
  const { user } = useAuth();
  const { classes, classId, setClassId, locked } = usePracticeClass(user?.id, params.get('assignment'));
  useEffect(() => { const r = params.get('raag'); if (r && getRaag(r)) update({ raag: r, system: systemForRaag(r, s.system) }); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const raag = getRaag(s.raag) ?? getRaag('yaman')!;
  const inClass = (classes?.length ?? 0) > 0;
  const [share, setShare] = useState(false);
  useEffect(() => { setShare(inClass && s.level === 'advanced'); }, [inClass, s.level]);
  const [recording, setRecording] = useState(false);
  const [frames, setFrames] = useState<PitchFrame[]>([]);
  const [elapsed, setElapsed] = useState(0);
  const [report, setReport] = useState<AlaapReport | null>(null);
  const [blob, setBlob] = useState<Blob | null>(null);
  const [recId, setRecId] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const mic = useRef<MicSession | null>(null);
  const audio = useRef<HTMLAudioElement>(null);
  const blobUrl = useMemo(() => (blob ? URL.createObjectURL(blob) : null), [blob]);
  useEffect(() => () => { void mic.current?.stop(); }, []);
  useEffect(() => () => { if (blobUrl) URL.revokeObjectURL(blobUrl); }, [blobUrl]);

  const start = async () => {
    setError(null); setReport(null); setFrames([]); setBlob(null); setRecId(null); setSent(false);
    if (!tanpura.playing) await tanpura.start();
    const live: PitchFrame[] = [];
    const session = new MicSession(s.sa, (f) => {
      live.push(f);
      if (live.length % 4 === 0) { setFrames(live.slice()); setElapsed(f.t); }
      if (f.t >= MAX_SEC) void stop();
    });
    try { await session.start({ record: true }); } catch { setError('Please allow the microphone so we can hear you sing.'); return; }
    mic.current = session; setRecording(true);
  };

  const stop = async () => {
    const session = mic.current; if (!session) return;
    mic.current = null; setRecording(false);
    const b = await session.stop();
    tanpura.stop();
    const fs = session.frames;
    setFrames(fs); setBlob(b);
    // analyse in the next tick so the screen updates first
    await new Promise((r) => setTimeout(r, 30));
    const r = analyseAlaap(fs, raag, s.system, s.deviation);
    setReport(r);
    if (!user) return;
    void saveAttempt(user.id, { raag: raag.slug, system: s.system, exercise: 'alaap', level: s.level, sa: s.sa, details: { inRaagPct: r.inRaagPct, outOfRaag: r.outOfRaag.length, duration: r.durationSec } as never, assignment_id: params.get('assignment') });
    const path = share && b ? await uploadPracticeAudio(user.id, b) : null;
    if (share && b && !path) { setError("Audio could not upload. Your teacher has not received this recording."); return; }
    const { data, error: saveError } = await supabase.from('practice_recordings').insert({
      user_id: user.id, raag: raag.slug, exercise: 'alaap', sa: s.sa, duration_sec: r.durationSec, contour: packContour(fs) as never,
      summary: r as never, audio_path: path, shared_with_teacher: share && inClass, class_id: share && inClass ? classId : null, assignment_id: params.get('assignment'),
    }).select('id').single();
    setRecId(data?.id ?? null);
    if (saveError) setError("Could not save the recording. Your teacher has not received it.");
    if (!saveError && share && inClass) setSent(true);
  };

  const sendToTeacher = async () => {
    if (!user || !recId || !blob || !classes?.[0]) return;
    const path = await uploadPracticeAudio(user.id, blob);
    if (!path) { toast.error("Audio could not upload. Please try again online."); return; }
    const { error: e } = await supabase.from('practice_recordings').update({ audio_path: path, shared_with_teacher: true, class_id: classId }).eq('id', recId);
    if (e) toast.error('Could not send it. Please try again.'); else { setSent(true); toast.success('Sent to your teacher'); }
  };

  const seek = (t: number) => { if (audio.current) { audio.current.currentTime = t; void audio.current.play(); } };
  const outMarks = report?.outOfRaag.map((o) => ({ at: o.at, label: fmt(o.at) })) ?? [];

  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <main className="container mx-auto max-w-4xl px-4 py-6 space-y-5">
        <Link to="/practice" className="inline-flex items-center gap-1 text-sm text-muted-foreground"><ArrowLeft className="h-4 w-4" /> Practice</Link>
        <header>
          <h1 className="text-3xl font-bold">{s.system === 'carnatic' ? 'Alapana' : 'Alaap'} Practice</h1>
          <p className="text-muted-foreground">{raagDisplayName(raag, s.system)} · Sa = {s.sa} · tanpura only, no beat. Sing freely for 1–5 minutes.</p>
        </header>
        {!recording && !report && <PracticeControls s={s} update={update} tanpura={tanpura} allRaags freeSinging />}

        <div className="flex flex-wrap items-center gap-3">
          {recording ? (
            <Button size="lg" className="h-16 px-8 text-lg gap-2" onClick={stop}><Square className="h-5 w-5" /> Stop · {fmt(elapsed)}</Button>
          ) : (
            <Button size="lg" className="h-16 px-8 text-lg gap-2" onClick={start}><Mic className="h-6 w-6" /> {report ? 'Record again' : 'Start alaap'}</Button>
          )}
          {inClass && !report && <div className="flex items-center gap-2"><Switch id="share" checked={share} onCheckedChange={setShare} disabled={recording} /><Label htmlFor="share">Save this alaap for my teacher</Label></div>}
        </div>
        {inClass && <PracticeClassPicker classes={classes} classId={classId} setClassId={setClassId} disabled={recording || locked || sent} />}
        {error && <p className="text-destructive">{error}</p>}

        <PitchGraph deviation={s.deviation} frames={frames} allowed={raagPitchClasses(raag)} system={s.system} follow={recording} windowSec={recording ? 12 : undefined} marks={outMarks} onSeek={blobUrl ? seek : undefined} height={260} />
        {blobUrl && <audio ref={audio} src={blobUrl} controls className="w-full" />}
        {report && blobUrl && <p className="text-xs text-muted-foreground">Tap anywhere on the graph to hear that moment.</p>}

        {report && <AlaapReportView deviation={s.deviation} r={report} raag={raag} system={s.system} onSeek={blobUrl ? seek : undefined} />}

        {report && user && inClass && !sent && <Button size="lg" className="gap-2" onClick={sendToTeacher} disabled={!recId}><Send className="h-5 w-5" /> Send to my teacher</Button>}
        {report && sent && <p className="text-success font-medium">Sent to your teacher. Their notes will show in <Link className="underline" to="/class-hub">My class</Link>.</p>}
        {report && !user && <p className="text-sm text-muted-foreground"><Link to="/login" className="underline">Sign in</Link> to save this and send it to your teacher.</p>}
        {report && user && !inClass && <p className="text-sm text-muted-foreground">Join your teacher's class in <Link to="/class-hub" className="underline">My class</Link> to send recordings for feedback.</p>}
      </main>
    </div>
  );
}
