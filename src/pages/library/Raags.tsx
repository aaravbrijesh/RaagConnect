import { Link, useSearchParams } from 'react-router-dom';
import LearningLayout from '@/components/learning/LearningLayout';
import { Input } from '@/components/ui/input';
import { raagsForSystem, raagDisplayName } from '@/lib/music/raags';
import { usePracticeSettings } from '@/hooks/usePracticeSettings';
export default function Raags() {
  const [p, setP] = useSearchParams(); const term = p.get('q') ?? '';
  const [s, update] = usePracticeSettings();
  const list = raagsForSystem(s.system).filter(r => `${raagDisplayName(r, s.system)} ${r.mood}`.toLowerCase().includes(term.toLowerCase()));
  return <LearningLayout title="Explore raags" description="Learn the notes, the phrases, and the feeling behind each raag.">
    <div className="flex flex-wrap gap-3"><label className="flex items-center gap-3">Tradition<select aria-label="Learning tradition" className="h-12 rounded-md border bg-background px-3" value={s.system} onChange={e => update({ system: e.target.value as typeof s.system })}><option value="hindustani">Hindustani</option><option value="carnatic">Carnatic</option></select></label><Input className="flex-1 min-w-48" aria-label="Search raags" placeholder="Search by raag or mood" value={term} onChange={e => setP(prev => { prev.set('q', e.target.value); return prev; })} /></div>
    <p className="text-sm text-muted-foreground">Showing only {s.system === 'hindustani' ? 'Hindustani' : 'Carnatic'} ragas. Reference notes are a starting point; your teacher guides phrases and ornamentation.</p>
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{list.map(r => <Link key={r.slug} to={`/raags/${r.slug}`} className="rounded-2xl border bg-card p-5 hover:border-primary"><h2 className="text-xl font-semibold">{raagDisplayName(r, s.system)} {s.system === 'hindustani' && <span className="text-muted-foreground">{r.devanagari}</span>}</h2><p className="text-sm text-muted-foreground mt-2">{s.system === 'hindustani' ? `${r.time} · ` : ''}{r.mood}</p></Link>)}</div>
    {list.length === 0 && <p>No ragas match this search in your chosen tradition.</p>}
  </LearningLayout>;
}
