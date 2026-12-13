import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { useUserRoles } from '@/hooks/useUserRoles';
import { useViewMode, MODE_LABELS } from '@/hooks/useViewMode';
import { useSongs } from '@/hooks/useLearningData';
import Nav from '@/components/Nav';
import StoreButtons from '@/components/StoreButtons';
import OrganizerDashboard from '@/components/OrganizerDashboard';
import TeacherDashboard from '@/components/TeacherDashboard';
import ArtistDashboard from '@/components/ArtistDashboard';
import AttendeeDashboard from '@/components/AttendeeDashboard';
import { ArrowRight, Calendar, GraduationCap, Music2 } from 'lucide-react';
import { getRaag, RAAGS } from '@/lib/music/raags';
import { DEVICE_CERTIFICATION, PRACTICE_OFFER } from '@/lib/distribution';

function PracticeWorkspaceWelcome() {
  return <section className="container mx-auto max-w-5xl px-4 pt-14 pb-10 space-y-8"><div className="max-w-3xl"><p className="text-primary text-sm font-semibold tracking-widest uppercase mb-4">Your way into Indian classical music</p><h1 className="text-4xl md:text-6xl font-bold leading-tight">Every song you love has a Raag.<br /><span className="text-primary">Find it. Learn it. Sing it.</span></h1><p className="text-lg text-muted-foreground mt-6 max-w-2xl">Learn a Raag. Sing it back. Get better every day.</p><div className="flex flex-wrap gap-3 mt-7"><Button asChild size="lg" className="h-14 gap-2"><Link to="/practice"><Music2 className="h-5 w-5" />Start Practicing — Free</Link></Button><Button asChild variant="outline" size="lg" className="h-14"><Link to="/find-raag">Find the Raag of a Song</Link></Button></div></div><div className="rounded-2xl border bg-card p-6 md:p-8"><h2 className="text-2xl font-semibold">Your teacher teaches. We help you practice between lessons.</h2><p className="text-muted-foreground mt-3">Listen to a phrase. Sing it back. Get one clear tip. Start with Sa Re Ga, or practise a long alaap and a full bandish.</p><p className="text-sm text-muted-foreground mt-2">Any Sa. Slow or fast. Real tabla recordings and a Light tanpura drone. Recorded tanpura sounds are still to come.</p><div className="flex flex-wrap gap-5 mt-4 text-primary"><Link to="/progress">My progress →</Link><Link to="/class-hub">My class →</Link><Link to="/raags">Explore raags →</Link></div></div></section>;
}

function VisitorLanding() {
  const songs = useSongs();
  const dayIndex = Math.floor(Date.now() / 86_400_000) % RAAGS.length;
  const dailyRaag = RAAGS[dayIndex];
  return <>
    <section className="container mx-auto max-w-5xl px-4 pt-14 pb-10">
      <div className="max-w-3xl"><p className="text-primary text-sm font-semibold tracking-widest uppercase mb-4">Your way into Indian classical music</p><h1 className="text-4xl md:text-6xl font-bold leading-tight text-balance">Every song you love has a Raag. <span className="text-primary">Find it. Learn it. Sing it.</span></h1><p className="text-lg text-muted-foreground mt-6">Learn a Raag. Sing it back. Get better every day.</p><p className="mt-5 text-lg font-semibold">{PRACTICE_OFFER}</p><div className="mt-7"><StoreButtons /></div><div className="flex flex-wrap gap-3 mt-5"><Button asChild variant="outline" size="lg" className="h-12"><Link to="/practice">Try a short web practice</Link></Button><Button asChild variant="ghost" size="lg" className="h-12"><Link to="/find-raag">Find the Raag of a Song</Link></Button></div><p className="mt-5 max-w-2xl text-sm text-muted-foreground">{DEVICE_CERTIFICATION}</p></div>
    </section>

    <section className="border-t"><div className="container mx-auto max-w-5xl px-4 py-10"><p className="text-sm font-semibold uppercase tracking-widest text-primary">Raag of the Day</p><Link to={`/raags/${dailyRaag.slug}`} className="mt-3 block rounded-2xl border bg-card p-6 transition hover:border-primary"><h2 className="text-3xl font-semibold">{dailyRaag.name}</h2><p className="mt-2 text-muted-foreground">{dailyRaag.mood} · {dailyRaag.time}</p><span className="mt-4 inline-flex items-center gap-1 text-primary">Hear the scale and explore the Raag <ArrowRight className="h-4 w-4" /></span></Link></div></section>

    <section className="border-t"><div className="container mx-auto max-w-5xl px-4 py-10 space-y-5"><div className="flex flex-wrap items-end justify-between gap-3"><div><p className="text-sm font-semibold uppercase tracking-widest text-primary">From songs you know</p><h2 className="text-3xl font-semibold">Popular Songs &amp; Their Raags</h2></div><Button asChild variant="outline"><Link to="/songs">Open Song Library</Link></Button></div>{songs.isLoading ? <p role="status">Loading songs…</p> : songs.error ? <p>We couldn't load songs right now.</p> : <div className="grid gap-4 md:grid-cols-3">{songs.data?.slice(0, 3).map((song) => <Link key={song.id} to={`/songs/${song.id}`} className="rounded-2xl border bg-card p-5 transition hover:border-primary"><h3 className="text-xl font-semibold">{song.title}</h3><p className="mt-1 text-sm text-muted-foreground">{song.singer ?? 'Artist not listed'}</p><p className="mt-4 font-medium text-primary">{getRaag(song.raag)?.name ?? song.raag}</p></Link>)}</div>}</div></section>

    <section className="border-t"><div className="container mx-auto max-w-5xl px-4 py-10"><div className="rounded-2xl border bg-card p-7 space-y-4"><GraduationCap className="text-primary h-7 w-7" /><h2 className="text-2xl font-semibold">Classes that continue between lessons</h2><p className="max-w-2xl text-muted-foreground">Find a teacher, or set up your own class, assign homework and hear where a student got stuck.</p><div className="flex flex-wrap gap-3"><Button asChild><Link to="/classes">Find a teacher</Link></Button><Button asChild variant="outline"><Link to="/teacher">For teachers</Link></Button></div></div></div></section>

    <section className="border-t"><div className="container mx-auto max-w-5xl px-4 py-10 space-y-4"><h2 className="text-3xl font-semibold">Concerts, baithaks and student recitals</h2><p className="text-muted-foreground">Discover Indian classical music near you, or host a gathering of your own.</p><Button asChild variant="outline" className="gap-2"><Link to="/events"><Calendar className="h-4 w-4" />Browse events<ArrowRight className="h-4 w-4" /></Link></Button></div></section>
  </>;
}

export default function Home() {
  const { user, authLoading } = useAuth();
  const { roles, loading, isAdmin } = useUserRoles(user?.id);
  const { mode, modes } = useViewMode(roles);
  const host = Boolean(user && !loading && mode !== 'attendee');
  const workspace = Boolean(user && (isAdmin || host));
  return <div className="min-h-screen bg-background"><Nav />{authLoading || Boolean(user && loading) ? <main className="container mx-auto max-w-5xl px-4 py-10"><p role="status">Loading your music space…</p></main> : workspace ? <>{modes.length > 1 && <div className="border-b bg-secondary/40 px-4 py-2 text-center text-sm">You're in <strong>{MODE_LABELS[mode]} mode</strong> · switch at the top right</div>}<div className="container max-w-5xl mx-auto px-4 pt-4 flex flex-wrap gap-5 text-sm text-primary"><Link to="/practice">Practice at home</Link><Link to="/class-hub">My class</Link><Link to="/teacher">Classes, lessons & events</Link></div><PracticeWorkspaceWelcome />{mode === 'organizer' ? <OrganizerDashboard /> : mode === 'teacher' ? <TeacherDashboard /> : mode === 'artist' ? <ArtistDashboard /> : <section className="border-t"><AttendeeDashboard /></section>}</> : <VisitorLanding />}</div>;
}
