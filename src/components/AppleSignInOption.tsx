import { Button } from '@/components/ui/button';
import appleLogo from '@/assets/apple-sign-in-white.asset.json';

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
      className="w-full h-12 sm:h-14 py-0 px-[6%] sm:px-[8%] gap-2 bg-black text-white hover:bg-black text-[20px] sm:text-[24px] font-medium"
      style={{ fontFamily: '-apple-system, BlinkMacSystemFont, sans-serif' }}
    >
      <img src={appleLogo.url} alt="" className="h-12 sm:h-14 w-auto shrink-0" />
      Continue with Apple
    </Button>
  );
}