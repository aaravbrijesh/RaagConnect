import type { Level } from '@/lib/music/exercises';
import type { System } from '@/lib/music/swaras';
import { getRaag, raagsForSystem } from '@/lib/music/raags';
export const DEVIATION_DEFAULTS: Record<Level, number> = { beginner: 45, intermediate: 30, advanced: 20 };
export const clampDeviation = (v: number) => Math.max(10, Math.min(75, Number.isFinite(v) ? v : 45));
export const clampBpm = (v: number) => Math.max(30, Math.min(180, Number.isFinite(v) ? v : 60));
export const secondsPerBeat = (bpm: number) => 60 / clampBpm(bpm);
export function raagForSystem(slug: string, system: System) {
  const list = raagsForSystem(system);
  return list.find(r => r.slug === slug)?.slug ?? list.find(r => r.core)?.slug ?? list[0].slug;
}
export function systemForRaag(slug: string, current: System): System {
  return raagsForSystem(current).some(r => r.slug === slug) ? current : getRaag(slug)?.system ?? 'hindustani';
}
