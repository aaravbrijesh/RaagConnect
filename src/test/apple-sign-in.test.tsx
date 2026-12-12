import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import AppleSignInOption from '@/components/AppleSignInOption';

afterEach(cleanup);

describe('Apple sign-in option', () => {
  it('starts Apple sign-in when selected', () => {
    const onContinue = vi.fn();
    render(<AppleSignInOption onContinue={onContinue} />);

    screen.getByRole('button', { name: 'Continue with Apple' }).click();

    expect(onContinue).toHaveBeenCalledOnce();
  });

  it('prevents a duplicate sign-in attempt while authentication is busy', () => {
    const onContinue = vi.fn();
    render(<AppleSignInOption onContinue={onContinue} disabled />);

    const button = screen.getByRole('button', { name: 'Continue with Apple' });
    button.click();

    expect(button).toBeDisabled();
    expect(onContinue).not.toHaveBeenCalled();
  });
});
