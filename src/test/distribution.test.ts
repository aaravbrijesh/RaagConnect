import { describe, expect, it } from 'vitest';
import { canUseFullPractice, canUseWebPreview, DEVICE_CERTIFICATION, DETECTOR_PRICE, LIFETIME_PRICE, PRACTICE_OFFER } from '@/lib/distribution';

describe('store-managed practice distribution', () => {
  it('states free download, 30 days free, then one lifetime purchase', () => {
    expect(PRACTICE_OFFER).toBe('Free download. 30 days free. Then pay once, practice forever.');
    expect(LIFETIME_PRICE).toEqual({ us: '$29.99', india: '₹999' });
    expect(DETECTOR_PRICE).toEqual({ us: '$4.99', india: '₹99' });
  });

  it('lets native users practice without a Raag Connect login', () => {
    expect(canUseFullPractice(true, false)).toBe(true);
  });

  it('keeps the full web coach available to admins', () => {
    expect(canUseFullPractice(false, true)).toBe(true);
  });

  it('limits public web visitors to the real short Listen & Repeat preview', () => {
    expect(canUseFullPractice(false, false)).toBe(false);
    expect(canUseWebPreview('listen-repeat', '?preview=1')).toBe(true);
    expect(canUseWebPreview('listen-repeat', '')).toBe(false);
    expect(canUseWebPreview('alaap', '?preview=1')).toBe(false);
  });

  it('welcomes uncertified devices instead of blocking them', () => {
    expect(DEVICE_CERTIFICATION).toContain('Other devices are welcome to try it, but are not certified.');
    expect(DEVICE_CERTIFICATION).toContain('S23 and above');
    expect(DEVICE_CERTIFICATION).toContain('Pixel 8 and above');
  });
});
