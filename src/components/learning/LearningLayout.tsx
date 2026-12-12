import { Link } from 'react-router-dom';
import Nav from '@/components/Nav';
import Seo from '@/components/Seo';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';

export default function LearningLayout({ title, description, children, privatePage = false }: { title: string; description?: string; children: React.ReactNode; privatePage?: boolean }) {
  const { user, authLoading } = useAuth();
  return <div className="min-h-screen bg-background"><Seo title={`${title} — Raag Connect`} description={description ?? title} path={window.location.pathname} noindex={privatePage} /><Nav /><main className="container mx-auto max-w-5xl px-4 py-8 space-y-6"><div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground"><Link to="/practice">Practice</Link><Link to="/raags">Raags</Link><Link to="/songs">Song Library</Link><Link to="/class-hub">My class</Link><Link to="/progress">Progress</Link><Link to="/circles">Raag Circles</Link></div><header><h1 className="text-3xl md:text-4xl font-bold">{title}</h1>{description && <p className="text-muted-foreground mt-2">{description}</p>}</header>{privatePage && authLoading ? <p role="status">Loading your account…</p> : privatePage && !user ? <section className="rounded-xl border bg-card p-6 space-y-3"><p>Sign In to continue.</p><Button asChild><Link to="/login">Sign In</Link></Button></section> : children}</main></div>;
}
export function QueryState({ loading, error }: { loading?: boolean; error?: unknown }) { return loading ? <p role="status">Loading…</p> : error ? <p role="alert">We couldn't load this. Please try again.</p> : null; }
