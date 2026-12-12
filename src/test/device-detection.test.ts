import { describe, expect, it } from 'vitest';
import { detectDevicePlatform } from '@/hooks/useDevice';

describe('device detection', () => {
  it('recognizes Android phones such as the Galaxy S23', () => {
    expect(detectDevicePlatform('Mozilla/5.0 (Linux; Android 14; SM-S911B) AppleWebKit/537.36 Chrome/131.0 Mobile Safari/537.36')).toBe('android');
  });

  it('recognizes iPhones', () => {
    expect(detectDevicePlatform('Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 Version/18.1 Mobile/15E148 Safari/604.1')).toBe('ios');
  });

  it('recognizes iPads that report themselves as Macintosh', () => {
    expect(detectDevicePlatform('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15) AppleWebKit/605.1.15 Version/18.0 Safari/605.1.15', 5)).toBe('ios');
  });

  it('does not treat a desktop browser as a mobile platform', () => {
    expect(detectDevicePlatform('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0 Safari/537.36')).toBe('other');
  });
});
