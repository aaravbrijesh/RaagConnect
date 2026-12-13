import { Link } from 'react-router-dom';
import StoreButtons from '@/components/StoreButtons';
import { DEVICE_CERTIFICATION } from '@/lib/distribution';

const footerLinks = [
  { to: '/about', label: 'About' },
  { to: '/artists', label: 'Artists' },
  { to: '/knowledge', label: 'Knowledge' },
  { to: '/plans', label: 'Plans' },
  { to: '/privacy', label: 'Privacy' },
  { to: '/terms', label: 'Terms' },
];

export default function SiteFooter() {
  return (
    <footer className="border-t bg-card">
      <div className="container mx-auto max-w-6xl px-4 py-8">
        <div className="grid gap-8 md:grid-cols-2 md:items-start">
          <div className="max-w-md space-y-3">
            <Link to="/" className="font-semibold text-foreground">Raag Connect</Link>
            <p className="text-sm text-muted-foreground">Free download. 30 days free. Then pay once, practice forever.</p>
            <StoreButtons compact />
            <a href="mailto:contact@raagconnect.com" className="inline-block text-sm text-primary hover:underline">contact@raagconnect.com</a>
          </div>
          <div className="space-y-5 md:justify-self-end">
            <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-3 text-sm md:justify-end">
              {footerLinks.map((link) => <Link key={link.to} to={link.to} className="inline-flex min-h-11 items-center text-muted-foreground hover:text-foreground">{link.label}</Link>)}
            </nav>
            <p className="max-w-lg text-xs leading-relaxed text-muted-foreground">{DEVICE_CERTIFICATION}</p>
          </div>
        </div>
        <div className="mt-6 flex flex-col gap-2 border-t pt-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Raag Connect. All rights reserved.</p>
          <p>No ads in Practice or Classes. No open direct messages.</p>
        </div>
      </div>
    </footer>
  );
}
