import { Button } from '@/components/ui/button';
import appleLogo from '@/assets/apple-sign-in-black.svg';

interface AppleSignInOptionProps {
  onContinue: () => void;
  disabled?: boolean;
}

export default function AppleSignInOption({ onContinue, disabled = false }: AppleSignInOptionProps) {
  return (
    <Button
      type="button"
      onClick={onContinue}
      disabled={disabled}
      variant="outline"
      className="w-full h-12 py-0 px-[6%] gap-2 text-base font-medium"
      style={{ fontFamily: '-apple-system, BlinkMacSystemFont, sans-serif' }}
    >
      <img src={appleLogo} alt="" className="h-12 w-auto shrink-0" />
      Continue with Apple
    </Button>
  );
}
