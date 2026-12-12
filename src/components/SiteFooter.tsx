import { Link } from 'react-router-dom';

const footerLinks = [
  { to: '/about', label: 'About' },
  { to: '/artists', label: 'Artists' },
  { to: '/knowledge', label: 'Knowledge' },
  { to: '/privacy', label: 'Privacy' },
  { to: '/terms', label: 'Terms' },
];

export default function SiteFooter() {
  return (
    <footer className="border-t bg-card">
      <div className="container mx-auto max-w-6xl px-4 py-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="max-w-md space-y-2">
            <Link to="/" className="font-semibold text-foreground">Raag Connect</Link>
            <p className="text-sm text-muted-foreground">Find, practice, and share Indian classical music.</p>
            <a href="mailto:contact@raagconnect.com" className="inline-block text-sm text-primary hover:underline">
              contact@raagconnect.com
            </a>
          </div>
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-3 text-sm">
            {footerLinks.map((link) => (
              <Link key={link.to} to={link.to} className="text-muted-foreground hover:text-foreground">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="mt-6 flex flex-col gap-2 border-t pt-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Raag Connect. All rights reserved.</p>
          <p>No ads in Practice or Classes. No open direct messages.</p>
        </div>
      </div>
    </footer>
  );
}
