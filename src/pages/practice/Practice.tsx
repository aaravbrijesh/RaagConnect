import { Link } from 'react-router-dom';
import Nav from '@/components/Nav';
import Seo from '@/components/Seo';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import PracticeControls from '@/components/practice/PracticeControls';
import PhoneTips from '@/components/practice/PhoneTips';
import { usePracticeSettings } from '@/hooks/usePracticeSettings';
import { useTanpura } from '@/hooks/useTanpura';
import { EXERCISES, type Level } from '@/lib/music/exercises';
import { useAuth } from '@/contexts/AuthContext';
import { useMyAssignments } from '@/hooks/useMyClasses';
import { getRaag, raagDisplayName } from '@/lib/music/raags';
import { assignmentPath } from '@/lib/practice/progress';
import { BarChart3, ChevronRight, Headphones, ClipboardList } from 'lucide-react';
import useFullPracticeAccess from '@/hooks/useFullPracticeAccess';
import { FullPracticeGate, PracticeLoading } from '@/components/practice/PracticeAccess';

const LEVELS: { id: Level; label: string }[] = [
  { id: 'beginner', label: 'Beginner' }, { id: 'intermediate', label: 'Intermediate' }, { id: 'advanced', label: 'Advanced' },
];

export function exercisePath(id: string) {
  if (id === 'alaap') return '/practice/alaap';
  if (id === 'bandish') return '/bandishes';
  if (id === 'imitate') return '/practice/imitate';
  return `/practice/${id}`;
}

export default function Practice() {
  const [s, update] = usePracticeSettings();
  const tanpura = useTanpura(s);
  const { user } = useAuth();
  const { data: assignments } = useMyAssignments(user?.id);
  const list = EXERCISES.filter((e) => e.levels.includes(s.level) && !(s.system === 'carnatic' && e.id === 'bandish'));
  const due = (assignments ?? []).slice(0, 3);
  const access = useFullPracticeAccess();
  if (access.loading) return <PracticeLoading />;
  if (!access.allowed) return <FullPracticeGate />;
  return (
    <div className="min-h-screen bg-background">
      <Seo title="Practice — Raag Connect" description="Learn a raag. Sing it back. Get better every day. Practice sargam, alankars, alaap and bandish at home with tanpura and tabla." path="/practice" />
      <Nav />
      <main className="container mx-auto max-w-3xl px-4 py-6 space-y-6">
        <header className="space-y-2">
          <h1 className="text-3xl md:text-4xl font-bold">Learn a raag. Sing it back.<br />Get better every day.</h1>
          <p className="text-muted-foreground">Your teacher teaches. We help you practice between lessons.</p>
        </header>

        <PhoneTips />

        <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Level">
          {LEVELS.map((l) => (
            <button key={l.id} type="button" role="radio" aria-checked={s.level === l.id} onClick={() => update({ level: l.id })}
              className={`h-14 rounded-xl border text-base font-semibold transition ${s.level === l.id ? 'bg-primary text-primary-foreground border-primary' : 'bg-card hover:bg-secondary'}`}>
              {l.label}
            </button>
          ))}
        </div>

        <PracticeControls s={s} update={update} tanpura={tanpura} />

        <p className="flex items-center gap-2 text-sm text-muted-foreground"><Headphones className="h-4 w-4" /> Headphones help the app hear only your voice.</p>

        {due.length > 0 && (
          <section className="rounded-xl border bg-card p-4 space-y-3">
            <h2 className="font-semibold flex items-center gap-2"><ClipboardList className="h-5 w-5 text-primary" /> Homework from your teacher</h2>
            {due.map((a) => (
              <Link key={a.id} to={assignmentPath(a)}
                className="flex items-center justify-between rounded-lg border p-3 hover:bg-secondary">
                <div>
                  <p className="font-medium">{a.title}</p>
                  <p className="text-xs text-muted-foreground">{getRaag(a.raag)?.name ?? a.raag} · {EXERCISES.find((e) => e.id === a.exercise)?.title ?? a.exercise}{a.due_date ? ` · due ${new Date(a.due_date + 'T00:00').toLocaleDateString()}` : ''}</p>
                </div>
                <ChevronRight className="h-5 w-5" />
              </Link>
            ))}
          </section>
        )}

        <section className="grid gap-3 sm:grid-cols-2">
          {list.map((e) => (
            <Link key={e.id} to={exercisePath(e.id)} className="group rounded-2xl border bg-card p-5 min-h-28 flex flex-col justify-between hover:border-primary transition">
              <div>
                <h3 className="text-xl font-semibold">{s.system === 'carnatic' && e.carnaticTitle ? e.carnaticTitle : e.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{s.system === 'carnatic' ? e.blurb.replace('Sa Re Ga, Re Ga Ma', 'Sa Ri Ga, Ri Ga Ma').replace('pakad', 'reference phrase') : e.blurb}</p>
              </div>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary">Start <ChevronRight className="h-4 w-4" /></span>
            </Link>
          ))}
        </section>

        <div className="flex flex-wrap gap-3">
          <Button asChild variant="outline" size="lg" className="gap-2"><Link to="/progress"><BarChart3 className="h-5 w-5" /> My progress</Link></Button>
          <Button asChild variant="ghost" size="lg"><Link to={`/raags/${s.raag}`}>About {raagDisplayName(getRaag(s.raag)!, s.system)}</Link></Button>
          {s.level !== 'beginner' && <Badge variant="secondary" className="self-center">Advanced results show facts only — artistry needs your teacher.</Badge>}
        </div>
      </main>
    </div>
  );
}
