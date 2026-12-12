import { Link } from 'react-router-dom';
import { Music2, GraduationCap, Users } from 'lucide-react';
import Nav from '@/components/Nav';
import { Button } from '@/components/ui/button';

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <main className="container mx-auto max-w-4xl px-4 py-12">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">About Raag Connect</p>
        <h1 className="text-4xl font-bold leading-tight md:text-5xl">A simpler way into Indian classical music.</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Raag Connect helps listeners discover the raags behind songs they love, gives students a focused place to practice between lessons, and helps teachers stay connected to their students’ progress.
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          <section className="rounded-xl border bg-card p-6">
            <Music2 className="mb-4 h-6 w-6 text-primary" />
            <h2 className="text-lg font-semibold">Practice with purpose</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Work on notes, phrases, alaap, and bandishes with clear, objective feedback and real tabla recordings.</p>
          </section>
          <section className="rounded-xl border bg-card p-6">
            <GraduationCap className="mb-4 h-6 w-6 text-primary" />
            <h2 className="text-lg font-semibold">Learn with a teacher</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Teachers can share homework, references, and timely feedback while students keep control of their recordings.</p>
          </section>
          <section className="rounded-xl border bg-card p-6">
            <Users className="mb-4 h-6 w-6 text-primary" />
            <h2 className="text-lg font-semibold">Connect through music</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Explore artists, classes, concerts, and optional raag-focused reflections in a privacy-conscious community.</p>
          </section>
        </div>

        <section className="mt-10 rounded-xl border bg-secondary/40 p-6 md:p-8">
          <h2 className="text-2xl font-semibold">Built on honest guidance</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            We do not claim to identify a raag from recorded audio. Song and raag information is a learning guide, and expert-review labels are shown only where review has happened. Advanced practice results are objective observations, not a substitute for a teacher’s musical judgment.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild><Link to="/practice">Start practicing</Link></Button>
            <Button asChild variant="outline"><Link to="/find-raag">Find a raag</Link></Button>
          </div>
        </section>

        <p className="mt-8 text-sm text-muted-foreground">
          Questions or feedback? Email <a className="text-primary hover:underline" href="mailto:contact@raagconnect.com">contact@raagconnect.com</a>.
        </p>
      </main>
    </div>
  );
}
