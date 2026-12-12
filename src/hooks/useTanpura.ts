import { useEffect, useRef, useState } from 'react';
import { Tanpura } from '@/lib/audio/tanpura';
import { getRaag } from '@/lib/music/raags';
import type { PracticeSettings } from './usePracticeSettings';

export function useTanpura(s: PracticeSettings) {
  const ref = useRef<Tanpura | null>(null);
  const [playing, setPlaying] = useState(false);
  const drone = getRaag(s.raag)?.drone ?? 'P';
  useEffect(() => { ref.current?.set({ sa: s.sa, drone, volume: s.tanpuraVolume, tempo: s.tanpuraTempo, style: s.tanpuraStyle }); }, [s.sa, drone, s.tanpuraVolume, s.tanpuraTempo, s.tanpuraStyle]);
  useEffect(() => () => ref.current?.stop(), []);
  const start = async () => {
    if (!ref.current) ref.current = new Tanpura({ sa: s.sa, drone, volume: s.tanpuraVolume, tempo: s.tanpuraTempo, style: s.tanpuraStyle });
    await ref.current.start(); setPlaying(true);
  };
  const stop = () => { ref.current?.stop(); setPlaying(false); };
  return { playing, start, stop, toggle: () => (playing ? stop() : start()) };
}
