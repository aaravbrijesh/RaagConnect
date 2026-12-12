import { Smartphone } from 'lucide-react';
import { useDevice } from '@/hooks/useDevice';

export default function PhoneTips() {
  const { isAndroid, isIOS, isStandalone } = useDevice();
  if (isStandalone || (!isAndroid && !isIOS)) return null;

  return (
    <details className="rounded-xl border bg-card p-4 lg:hidden">
      <summary className="flex cursor-pointer list-none items-center gap-2 font-medium">
        <Smartphone className="h-5 w-5 text-primary" />
        Use Raag Connect on your {isIOS ? 'iPhone or iPad' : 'Android phone'}
      </summary>
      <div className="mt-3 space-y-2 text-sm text-muted-foreground">
        {isIOS ? (
          <>
            <p>To install: open Raag Connect in Safari, tap <strong className="text-foreground">Share</strong>, then <strong className="text-foreground">Add to Home Screen</strong>.</p>
            <p>If you cannot hear the tanpura, turn off Silent Mode and check your volume.</p>
          </>
        ) : (
          <p>To install: open the browser menu, then tap <strong className="text-foreground">Add to Home screen</strong> or <strong className="text-foreground">Install app</strong>.</p>
        )}
      </div>
    </details>
  );
}
