import { getAudioContext } from './context';
import type { Taal } from '@/lib/music/taals';
import na from '@/assets/tabla/tabla_na.mp3.asset.json';
import naO from '@/assets/tabla/tabla_na_o.mp3.asset.json';
import naS from '@/assets/tabla/tabla_na_s.mp3.asset.json';
import tun1 from '@/assets/tabla/tabla_tun1.mp3.asset.json';
import tun2 from '@/assets/tabla/tabla_tun2.mp3.asset.json';
import te1 from '@/assets/tabla/tabla_te1.mp3.asset.json';
import te2 from '@/assets/tabla/tabla_te2.mp3.asset.json';
import ghe1 from '@/assets/tabla/tabla_ghe1.mp3.asset.json';
import ke1 from '@/assets/tabla/tabla_ke1.mp3.asset.json';
import re from '@/assets/tabla/tabla_re.mp3.asset.json';

/**
 * Real tabla recordings (CC0, Sonic Pi / Freesound user mmiron). Never synthesised.
 * Compound bols (Dha, Dhin) are played the way a tabla player does: both drums struck together.
 */
const SAMPLE_URLS = { na: na.url, naO: naO.url, naS: naS.url, tun1: tun1.url, tun2: tun2.url, te1: te1.url, te2: te2.url, ghe: ghe1.url, ke: ke1.url, re: re.url };
type SampleKey = keyof typeof SAMPLE_URLS;

const BOL_MAP: Record<string, SampleKey[]> = {
  Dha: ['na', 'ghe'], Dhin: ['tun1', 'ghe'], Dhi: ['tun1', 'ghe'], Ge: ['ghe'], Na: ['na'], Ta: ['naS'],
  Tin: ['tun2'], Tu: ['tun1'], Kat: ['ke'], Ka: ['ke'], Ke: ['ke'], Ki: ['ke'], Ti: ['te1'], Ra: ['re'], Te: ['te2'],
};

const buffers = new Map<SampleKey, AudioBuffer>();
let loading: Promise<void> | null = null;

export function loadTablaSamples(): Promise<void> {
  if (loading) return loading;
  const ctx = getAudioContext();
  loading = Promise.all(
    (Object.keys(SAMPLE_URLS) as SampleKey[]).map(async (k) => {
      const res = await fetch(SAMPLE_URLS[k]);
      buffers.set(k, await ctx.decodeAudioData(await res.arrayBuffer()));
    }),
  ).then(() => undefined).catch((e) => { loading = null; throw e; });
  return loading;
}

export class TablaPlayer {
  private gain: GainNode | null = null;
  private timer: number | null = null;
  private nextBeatTime = 0;
  private beatIndex = 0;
  /** AudioContext time of the first sam */
  startTime = 0;
  playing = false;
  /** Beats of the cycle to loop between (1-based, inclusive). */
  onBeat?: (beat: number, time: number) => void;

  constructor(public taal: Taal, public bpm: number, public volume = 0.8) {}

  setBpm(bpm: number) { this.bpm = bpm; }
  setVolume(v: number) { this.volume = v; if (this.gain) this.gain.gain.value = v; }

  async start(delay = 0.15) {
    await loadTablaSamples();
    const ctx = getAudioContext();
    this.stop();
    this.gain = ctx.createGain();
    this.gain.gain.value = this.volume;
    this.gain.connect(ctx.destination);
    this.playing = true;
    this.beatIndex = 0;
    this.nextBeatTime = ctx.currentTime + delay;
    this.startTime = this.nextBeatTime;
    const tick = () => {
      if (!this.gain) return;
      while (this.nextBeatTime < ctx.currentTime + 0.2) {
        const beatInCycle = this.beatIndex % this.taal.beats;
        const strokes = this.taal.theka[beatInCycle];
        const beatLen = 60 / this.bpm;
        strokes.forEach((bol, i) => {
          if (bol === '-') return;
          const t = this.nextBeatTime + (i * beatLen) / strokes.length;
          const keys = BOL_MAP[bol] ?? ['na'];
          keys.forEach((k) => {
            const buf = buffers.get(k);
            if (!buf || !this.gain) return;
            const src = ctx.createBufferSource();
            src.buffer = buf;
            const g = ctx.createGain();
            g.gain.value = beatInCycle === 0 && i === 0 ? 1 : 0.8;
            src.connect(g).connect(this.gain);
            src.start(t);
          });
        });
        const beatNo = beatInCycle + 1;
        const at = this.nextBeatTime;
        if (this.onBeat) window.setTimeout(() => this.onBeat?.(beatNo, at), Math.max(0, (at - ctx.currentTime) * 1000));
        this.nextBeatTime += beatLen;
        this.beatIndex++;
      }
    };
    tick();
    this.timer = window.setInterval(tick, 25);
  }

  stop() {
    this.playing = false;
    if (this.timer) window.clearInterval(this.timer);
    this.timer = null;
    this.gain?.disconnect();
    this.gain = null;
  }
}
