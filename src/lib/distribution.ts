export const PRACTICE_OFFER = 'Free download. 30 days free. Then pay once, practice forever.';
export const LIFETIME_PRICE = { us: '$29.99', india: '₹999' } as const;
export const DETECTOR_PRICE = { us: '$4.99', india: '₹99' } as const;
export const DEVICE_CERTIFICATION = 'Best on S23 and above, Pixel 8 and above, and recent iPhones and iPads. Other devices are welcome to try it, but are not certified.';

/** Stores own the trial and purchase. Native users and web admins get the full coach. */
export function canUseFullPractice(isNative: boolean, isAdmin: boolean) {
  return isNative || isAdmin;
}

/** The public web offers one genuine short exercise, never a fake dashboard. */
export function canUseWebPreview(exercise: string | undefined, search: string) {
  return exercise === 'listen-repeat' && new URLSearchParams(search).get('preview') === '1';
}
