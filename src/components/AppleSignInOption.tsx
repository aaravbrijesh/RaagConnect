import { useId } from 'react';
import { Button } from '@/components/ui/button';
import appleLogo from '@/assets/apple-sign-in-white.asset.json';

// Apple requires the owner's Developer credentials before this can be enabled.
export default function AppleSignInOption() {
  const descriptionId = useId();
  return (
    <div className="space-y-1.5">
      <Button
        type="button"
        disabled
        aria-describedby={descriptionId}
        className="w-full h-10 py-0 px-[8%] gap-1 bg-black text-white hover:bg-black disabled:opacity-100 text-[17.2px] font-medium"
        style={{ fontFamily: '-apple-system, BlinkMacSystemFont, sans-serif' }}
      >
        <img src={appleLogo.url} alt="" className="h-10 w-auto shrink-0" />
        Continue with Apple
      </Button>
      <p id={descriptionId} className="text-center text-xs text-muted-foreground">
        Apple sign-in is coming soon. Use Google or email for now.
      </p>
    </div>
  );
}