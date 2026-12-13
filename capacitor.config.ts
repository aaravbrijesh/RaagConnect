import type { CapacitorConfig } from '@capacitor/cli';

const serverUrl = process.env.CAPACITOR_SERVER_URL ?? 'https://34bde0ab-c9ee-4c85-b8e3-99cb52380d6b.lovableproject.com?forceHideBadge=true';

const config: CapacitorConfig = {
  appId: 'app.lovable.p34bde0abc9ee4c85b8e399cb52380d6b',
  appName: 'raagconnect',
  webDir: 'dist',
  // Development uses the Lovable sandbox. For store builds set
  // CAPACITOR_SERVER_URL=https://raagconnect.com so existing OAuth returns keep working.
  server: {
    url: serverUrl,
    cleartext: true,
  },
  ios: {
    contentInset: 'always',
    allowsLinkPreview: false,
  },
  android: {
    allowMixedContent: false,
  },
};

export default config;
