import { useEffect, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import type { SaName, System } from '@/lib/music/swaras';
import type { Level } from '@/lib/music/exercises';
import type { TanpuraStyle } from '@/lib/audio/tanpura';
import { DEVIATION_DEFAULTS, clampBpm, clampDeviation, raagForSystem } from '@/lib/practice/settings';
import { toast } from 'sonner';
export interface PracticeSettings {
  system: System; raag: string; sa: SaName; level: Level;
  tanpuraOn: boolean; tanpuraStyle: TanpuraStyle; bpm: number; deviation: number;
}
export const DEFAULTS: PracticeSettings = { system: 'hindustani', raag: 'yaman', sa: 'C', level: 'beginner', tanpuraOn: true, tanpuraStyle: 'light', bpm: 60, deviation: 45 };
let guest = DEFAULTS;
const listeners = new Set<() => void>();
const saves = new Map<string, Promise<unknown>>();
export function mergeSettings(current: PracticeSettings, patch: Partial<PracticeSettings>): PracticeSettings {
  const next = { ...current, ...patch };
  if (patch.level && patch.deviation === undefined) next.deviation = DEVIATION_DEFAULTS[patch.level];
  next.bpm = clampBpm(next.bpm); next.deviation = clampDeviation(next.deviation);
  next.raag = raagForSystem(next.raag, next.system);
  return next;
}
/** Account-scoped Cloud preferences; guests keep choices only for this open session. */
export function usePracticeSettings() {
  const { user } = useAuth(); const qc = useQueryClient();
  const [, rerender] = useState(0);
  useEffect(() => { const l = () => rerender(n => n + 1); listeners.add(l); return () => { listeners.delete(l); }; }, []);
  const key = ['practice-settings', user?.id];
  const q = useQuery({ queryKey: key, enabled: !!user, queryFn: async () => {
    const { data, error } = await supabase.from('practice_preferences').select('settings').eq('user_id', user!.id).maybeSingle();
    if (error) throw error;
    return mergeSettings(DEFAULTS, (data?.settings ?? {}) as Partial<PracticeSettings>);
  }, staleTime: Infinity });
  const settings = user ? q.data ?? DEFAULTS : guest;
  const update = (patch: Partial<PracticeSettings>) => {
    const next = mergeSettings(user ? qc.getQueryData<PracticeSettings>(key) ?? settings : guest, patch);
    if (!user) { guest = next; listeners.forEach(l => l()); return; }
    void qc.cancelQueries({ queryKey: key }); qc.setQueryData(key, next);
    const id = user.id;
    const save = (saves.get(id) ?? Promise.resolve()).catch(() => {}).then(async () => {
      const { error } = await supabase.from('practice_preferences').upsert({ user_id: id, settings: next as never });
      if (error) toast.error('Your practice choices could not be saved. Please try again online.');
    });
    saves.set(id, save);
  };
  return [settings, update] as const;
}
