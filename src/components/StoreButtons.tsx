import { Apple, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function StoreButtons({ compact = false }: { compact?: boolean }) {
  const stores = [
    { name: 'App Store', action: 'Download on the', icon: Apple },
    { name: 'Google Play', action: 'Get it on', icon: Play },
  ];
  return (
    <div aria-label="Mobile app downloads" className={`flex flex-wrap ${compact ? 'gap-2' : 'gap-3'}`}>
      {stores.map(({ name, action, icon: Icon }) => (
        <Button
          key={name}
          type="button"
          variant="outline"
          disabled
          title={`${name} listing coming soon`}
          className={`${compact ? 'h-12' : 'h-14'} min-w-44 flex-1 justify-start gap-3 px-4 sm:flex-none`}
        >
          <Icon className="h-6 w-6 shrink-0" aria-hidden="true" />
          <span className="text-left">
            <span className="block text-xs font-normal">{action}</span>
            <span className="block font-semibold">{name} · Coming soon</span>
          </span>
        </Button>
      ))}
    </div>
  );
}
