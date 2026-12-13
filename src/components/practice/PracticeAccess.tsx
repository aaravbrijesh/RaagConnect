import { Link } from 'react-router-dom';
import Nav from '@/components/Nav';
import Seo from '@/components/Seo';
import StoreButtons from '@/components/StoreButtons';
import { Button } from '@/components/ui/button';
import useFullPracticeAccess from '@/hooks/useFullPracticeAccess';
import { PRACTICE_OFFER } from '@/lib/distribution';

export function PracticeLoading() {
  return <div className="min-h-screen bg-background"><Nav /><main className="container mx-auto max-w-3xl px-4 py-8"><p role="status">Loading practice…</p></main></div>;
}

export function FullPracticeGate() {
  return (
    <div className="min-h-screen bg-background">
      <Seo title="Practice in the App — Raag Connect" description="Full Indian classical music practice in the Raag Connect iPhone, iPad and Android app." path="/practice" noindex />
      <Nav />
      <main className="container mx-auto max-w-3xl px-4 py-10 space-y-6">
        <section className="rounded-2xl border bg-card p-6 md:p-8 space-y-5">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">Full practice lives in the app</p>
          <h1 className="text-3xl font-bold md:text-4xl">Learn a Raag. Sing it back. Get better every day.</h1>
          <p className="text-muted-foreground">The full Practice Coach, long alaap and bandish practice live in the mobile app. No Raag Connect login is needed to begin your store-managed free trial.</p>
          <p className="font-semibold">{PRACTICE_OFFER}</p>
          <StoreButtons />
          <div className="flex flex-wrap gap-3 pt-2">
            <Button asChild size="lg" className="min-h-12"><Link to="/practice/listen-repeat?preview=1">Try a short web practice</Link></Button>
            <Button asChild variant="outline" size="lg" className="min-h-12"><Link to="/raags">Explore the Raag Library</Link></Button>
          </div>
        </section>
      </main>
    </div>
  );
}

export default function FullPracticeAccess({ children }: { children: React.ReactNode }) {
  const access = useFullPracticeAccess();
  if (access.loading) return <PracticeLoading />;
  return access.allowed ? children : <FullPracticeGate />;
}
