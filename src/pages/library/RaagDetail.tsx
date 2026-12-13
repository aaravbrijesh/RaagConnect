import { Link, useParams } from 'react-router-dom';
import LearningLayout, { QueryState } from '@/components/learning/LearningLayout';
import { getRaag, raagDisplayName } from '@/lib/music/raags';
import { swaraLabel } from '@/lib/music/swaras';
import { useSongs } from '@/hooks/useLearningData';
import { usePracticeSettings } from '@/hooks/usePracticeSettings';
import { systemForRaag } from '@/lib/practice/settings';
import { Button } from '@/components/ui/button';
import { verificationLabel } from '@/lib/practice/progress';
import NotFound from '@/pages/NotFound';
export default function RaagDetail() {
  const { slug } = useParams(); const r = getRaag(slug); const q = useSongs(); const [s] = usePracticeSettings();
  if (!r) return <NotFound />;
  const system = systemForRaag(r.slug, s.system); const carnatic = system === 'carnatic';
  const name = raagDisplayName(r, system); const notes = (a: string[]) => a.map(n => swaraLabel(n, system)).join(' · ');
  const facts = [[carnatic ? 'Melakarta / parent scale' : 'Thaat', r.thaat], ['Scale', notes(r.notes)], [carnatic ? 'Arohanam' : 'Aroh', notes(r.aroh)], [carnatic ? 'Avarohanam' : 'Avroh', notes(r.avroh)], [carnatic ? 'Reference phrase' : 'Pakad', notes(r.pakad)]];
  if (!carnatic) facts.push(['Vadi / Samvadi', notes([r.vadi, r.samvadi])]);
  const other = carnatic ? r.otherName ?? (r.shared && r.name !== name ? r.name : null) : r.carnatic !== '—' ? r.carnatic : null;
  return <LearningLayout title={`${name}${!carnatic && r.devanagari ? ` · ${r.devanagari}` : ''}`} description={`${!carnatic ? `${r.time} · ` : ''}${r.mood}`}>
    <div className="rounded-2xl border bg-card p-6 grid gap-5 sm:grid-cols-2">{facts.map(([k, v]) => <div key={k}><h2 className="text-sm font-semibold text-muted-foreground">{k}</h2><p className="mt-1 text-lg">{v}</p></div>)}</div>
    <section className="rounded-xl border bg-card p-5 space-y-2"><h2 className="text-xl font-semibold">About the raag</h2>{other && <p>{carnatic ? 'Hindustani related raag' : 'Carnatic equivalent / related scale'}: {other}.</p>}<p className="text-sm text-muted-foreground">Related scales do not mean identical ragas. Phrases, shruti, emphasis and ornamentation matter; learn these with your teacher.</p></section>
    <div className="flex flex-wrap gap-3"><Button asChild><Link to={`/practice/phrase?raag=${r.slug}`}>Practise the {carnatic ? 'phrase' : 'pakad'}</Link></Button><Button asChild variant="outline"><Link to={`/circles?raag=${r.slug}`}>Join the {name} circle</Link></Button></div>
    <section className="space-y-3"><h2 className="text-2xl font-semibold">Songs to explore</h2><QueryState loading={q.isLoading} error={q.error} />{q.data?.filter(song => getRaag(song.raag)?.slug === r.slug).slice(0, 5).map(song => <Link key={song.id} to={`/songs/${song.id}`} className="block rounded-xl border bg-card p-4"><p className="font-semibold">{song.title}</p><p className="text-sm text-muted-foreground">{song.film} · {song.language} · {verificationLabel(song.verification)}</p></Link>)}{q.data && !q.data.some(song => getRaag(song.raag)?.slug === r.slug) && <p>Examples are still being checked. <Link to="/find-raag" className="underline">Request a song</Link>.</p>}</section>
  </LearningLayout>;
}
