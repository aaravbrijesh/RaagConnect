import { scheduleClick } from './metronome';
import { getAudioContext } from './context';
import { swaraFrequency, type SaName } from '@/lib/music/swaras';

/** Plays a phrase with a soft harmonium-like voice. Resolves when done. */
export function playPhrase(tokens: string[], sa: SaName, beatSec: number, onNote?: (i: number) => void, metronome = false): { done: Promise<void>; stop: () => void } {
  const ctx = getAudioContext();
  const out = ctx.createGain();
  out.gain.value = 0.25;
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass'; filter.frequency.value = 2200;
  filter.connect(out).connect(ctx.destination);
  const start = ctx.currentTime + 0.1;
  const timers: number[] = [];
  tokens.forEach((tok, i) => {
    const t = start + i * beatSec;
    if (metronome) scheduleClick(t);
    const f = swaraFrequency(tok, sa) * 2; // an octave up sounds clearer on phone speakers
    [1, 2, 3].forEach((h, hi) => {
      const o = ctx.createOscillator();
      o.type = hi === 0 ? 'sawtooth' : 'sine';
      o.frequency.value = f * h;
      const g = ctx.createGain();
      const amp = [0.5, 0.25, 0.12][hi];
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(amp, t + 0.04);
      g.gain.setValueAtTime(amp, t + beatSec * 0.85);
      g.gain.linearRampToValueAtTime(0, t + beatSec * 0.98);
      o.connect(g).connect(filter);
      o.start(t); o.stop(t + beatSec);
    });
    if (onNote) timers.push(window.setTimeout(() => onNote(i), (t - ctx.currentTime) * 1000));
  });
  let resolve: () => void;
  const done = new Promise<void>((r) => { resolve = r; });
  const end = window.setTimeout(() => { out.disconnect(); resolve(); }, (start - ctx.currentTime + tokens.length * beatSec) * 1000 + 50);
  return {
    done,
    stop: () => { timers.forEach(clearTimeout); clearTimeout(end); out.disconnect(); resolve(); },
  };
}
