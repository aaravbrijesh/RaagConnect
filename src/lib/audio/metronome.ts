import { getAudioContext } from './context';
/** A quiet click, distinct from the real sampled tabla. */
export function scheduleClick(at: number) {
  const ctx = getAudioContext(); const oscillator = ctx.createOscillator(); const gain = ctx.createGain();
  oscillator.frequency.value = 1000; gain.gain.setValueAtTime(0.08, at); gain.gain.exponentialRampToValueAtTime(0.001, at + 0.035);
  oscillator.connect(gain).connect(ctx.destination); oscillator.start(at); oscillator.stop(at + 0.04);
  oscillator.onended = () => { oscillator.disconnect(); gain.disconnect(); };
}
export function startMetronome(beatSec: number) {
  const ctx = getAudioContext(); let next = ctx.currentTime + 0.1;
  const tick = () => { while (next < ctx.currentTime + 0.1) { scheduleClick(next); next += beatSec; } };
  tick(); const timer = window.setInterval(tick, 25);
  return { stop: () => window.clearInterval(timer) };
}
