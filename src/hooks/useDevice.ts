import { useMemo } from 'react';

export type DevicePlatform = 'android' | 'ios' | 'other';

export function detectDevicePlatform(userAgent: string, maxTouchPoints = 0): DevicePlatform {
  if (/android/i.test(userAgent)) return 'android';
  if (/iphone|ipad|ipod/i.test(userAgent) || (/macintosh/i.test(userAgent) && maxTouchPoints > 1)) return 'ios';
  return 'other';
}

export function useDevice() {
  return useMemo(() => {
    if (typeof navigator === 'undefined') {
      return { platform: 'other' as DevicePlatform, isAndroid: false, isIOS: false, hasTouch: false, isStandalone: false };
    }

    const platform = detectDevicePlatform(navigator.userAgent, navigator.maxTouchPoints);
    const appleNavigator = navigator as Navigator & { standalone?: boolean };
    return {
      platform,
      isAndroid: platform === 'android',
      isIOS: platform === 'ios',
      hasTouch: navigator.maxTouchPoints > 0,
      isStandalone: window.matchMedia('(display-mode: standalone)').matches || appleNavigator.standalone === true,
    };
  }, []);
}
