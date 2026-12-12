import { getAudioContext } from './context';
import { saFrequency, type SaName } from '@/lib/music/swaras';

/**
 * Tanpura drone.
 * Light: synthesised strings with a jawari-style harmonic "bloom", works for any Sa.
 * Realistic: real recorded drones (when present in TANPURA_SAMPLES for the chosen Sa).
 */
export const TANPURA_SAMPLES: Partial<Record<SaName, string>> = {};

export type TanpuraStyle = 'light' | 'realistic';
export function hasRealisticTanpura(sa: SaName) { return Boolean(TANPURA_SAMPLES[sa]); }

const bufferCache = new Map<string, AudioBuffer>();

function synthString(ctx: AudioContext, freq: number, seconds = 4.2): AudioBuffer {
  const key = `${Math.round(freq * 100)}`;
  const hit = bufferCache.get(key);
  if (hit) return hit;
  const sr = ctx.sampleRate;
  const len = Math.floor(sr * seconds);
  const buf = ctx.createBuffer(1, len, sr);
  const data = buf.getChannelData(0);
  const H = 18;
  const phases = Array.from({ length: H }, () => Math.random() * Math.PI * 2);
  for (let h = 1; h <= H; h++) {
    const f = freq * h * (1 + (h > 1 ? 0.0004 * h : 0));
    if (f > sr / 2.2) break;
    const w = (2 * Math.PI * f) / sr;
    const base = 1 / Math.pow(h, 0.9);
    const bloomAt = 0.15 + h * 0.07; // higher partials swell later — the jawari "buzz"
    const ph = phases[h - 1];
    for (let i = 0; i < len; i++) {
      const t = i / sr;
      const attack = Math.min(1, t / 0.01);
      const decay = Math.exp(-t / (2.6 - Math.min(1.6, h * 0.06)));
      const bloom = h === 1 ? 1 : 0.35 + 0.65 * Math.exp(-Math.pow((t - bloomAt) / (0.6 + h * 0.05), 2));
      const shimmer = 1 + 0.08 * Math.sin(2 * Math.PI * (0.7 + h * 0.13) * t + ph);
      data[i] += base * attack * decay * bloom * shimmer * Math.sin(w * i + ph);
    }
  }
  let peak = 0;
  for (let i = 0; i < len; i++) peak = Math.max(peak, Math.abs(data[i]));
  for (let i = 0; i < len; i++) data[i] = (data[i] / (peak || 1)) * 0.6;
  bufferCache.set(key, buf);
  return buf;
}

async function loadSample(ctx: AudioContext, url: string): Promise<AudioBuffer> {
  const hit = bufferCache.get(url);
  if (hit) return hit;
  const res = await fetch(url);
  const buf = await ctx.decodeAudioData(await res.arrayBuffer());
  bufferCache.set(url, buf);
  return buf;
}

export class Tanpura {
  private gain: GainNode | null = null;
  private timer: number | null = null;
  private sampleSrc: AudioBufferSourceNode | null = null;
  private nextTime = 0;
  private idx = 0;
  playing = false;

  constructor(private opts: { sa: SaName; drone: 'P' | 'm' | 'N'; volume: number; tempo: number; style: TanpuraStyle }) {}

  set(opts: Partial<Tanpura['opts']>) {
    const restart = this.playing && (opts.sa !== undefined && opts.sa !== this.opts.sa || opts.drone !== undefined && opts.drone !== this.opts.drone || opts.style !== undefined && opts.style !== this.opts.style);
    this.opts = { ...this.opts, ...opts };
    if (this.gain) this.gain.gain.setTargetAtTime(this.opts.volume, getAudioContext().currentTime, 0.1);
    if (restart) { this.stop(); void this.start(); }
  }

  async start() {
    const ctx = getAudioContext();
    this.stop();
    this.gain = ctx.createGain();
    this.gain.gain.value = this.opts.volume;
    this.gain.connect(ctx.destination);
    this.playing = true;
    const url = this.opts.style === 'realistic' ? TANPURA_SAMPLES[this.opts.sa] : undefined;
    if (url) {
      const buf = await loadSample(ctx, url);
      if (!this.playing) return;
      const src = ctx.createBufferSource();
      src.buffer = buf; src.loop = true; src.connect(this.gain); src.start();
      this.sampleSrc = src;
      return;
    }
    const sa = saFrequency(this.opts.sa);
    const second = this.opts.drone === 'P' ? sa * Math.pow(2, -5 / 12) : this.opts.drone === 'm' ? sa * Math.pow(2, -7 / 12) : sa * Math.pow(2, -1 / 12);
    const strings = [second, sa, sa, sa / 2];
    const bufs = strings.map((f) => synthString(ctx, f));
    this.nextTime = ctx.currentTime + 0.05;
    this.idx = 0;
    const tick = () => {
      if (!this.gain) return;
      const interval = 1.1 / this.opts.tempo;
      while (this.nextTime < ctx.currentTime + 0.3) {
        const i = this.idx % 4;
        const src = ctx.createBufferSource();
        src.buffer = bufs[i];
        const g = ctx.createGain();
        g.gain.value = i === 3 ? 0.9 : 0.7;
        const pan = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
        if (pan) { pan.pan.value = [-0.3, 0.1, 0.2, -0.1][i]; src.connect(g).connect(pan).connect(this.gain); } else src.connect(g).connect(this.gain);
        src.start(this.nextTime);
        this.nextTime += i === 3 ? interval * 1.6 : interval;
        this.idx++;
      }
    };
    tick();
    this.timer = window.setInterval(tick, 100);
  }

  stop() {
    this.playing = false;
    if (this.timer) window.clearInterval(this.timer);
    this.timer = null;
    try { this.sampleSrc?.stop(); } catch { /* already stopped */ }
    this.sampleSrc = null;
    if (this.gain) {
      const g = this.gain;
      const ctx = getAudioContext();
      g.gain.setTargetAtTime(0, ctx.currentTime, 0.15);
      window.setTimeout(() => g.disconnect(), 800);
    }
    this.gain = null;
  }
}
