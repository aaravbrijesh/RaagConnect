import { useEffect, useState } from 'react';
import type { SaName, System } from '@/lib/music/swaras';
import type { Level } from '@/lib/music/exercises';
import type { TanpuraStyle } from '@/lib/audio/tanpura';

export interface PracticeSettings {
  system: System; raag: string; sa: SaName; level: Level;
  tanpuraOn: boolean; tanpuraVolume: number; tanpuraTempo: number; tanpuraStyle: TanpuraStyle;
  speed: 0.5 | 0.75 | 1;
}
const DEFAULTS: PracticeSettings = { system: 'hindustani', raag: 'yaman', sa: 'C', level: 'beginner', tanpuraOn: true, tanpuraVolume: 0.5, tanpuraTempo: 1, tanpuraStyle: 'light', speed: 0.75 };
const KEY = 'raag_practice_settings';

function read(): PracticeSettings {
  try { return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { return DEFAULTS; }
}
const listeners = new Set<(s: PracticeSettings) => void>();

/** Device-level practice preferences (not user data), shared across practice screens. */
export function usePracticeSettings() {
  const [settings, setSettings] = useState<PracticeSettings>(read);
  useEffect(() => { const l = (s: PracticeSettings) => setSettings(s); listeners.add(l); return () => { listeners.delete(l); }; }, []);
  const update = (patch: Partial<PracticeSettings>) => {
    const next = { ...read(), ...patch };
    localStorage.setItem(KEY, JSON.stringify(next));
    listeners.forEach((l) => l(next));
  };
  return [settings, update] as const;
}
