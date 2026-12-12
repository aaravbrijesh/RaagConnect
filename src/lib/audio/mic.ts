import { getAudioContext } from './context';
import { detectPitch, rms } from './pitch';
import { hzToCents, type SaName } from '@/lib/music/swaras';

/** One pitch frame: seconds since start, cents above Sa (null = silence). */
export interface PitchFrame { t: number; c: number | null }

export const FRAME_RATE = 20; // frames per second — light enough for 5-minute takes on a phone

export class MicSession {
  private stream: MediaStream | null = null;
  private analyser: AnalyserNode | null = null;
  private source: MediaStreamAudioSourceNode | null = null;
  private timer: number | null = null;
  private recorder: MediaRecorder | null = null;
  private chunks: Blob[] = [];
  private buf = new Float32Array(2048);
  frames: PitchFrame[] = [];
  startedAt = 0; // AudioContext time
  mimeType = '';

  constructor(private sa: SaName, private onFrame?: (f: PitchFrame) => void) {}

  async start(opts: { record?: boolean } = {}) {
    const ctx = getAudioContext();
    this.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: false, autoGainControl: false } });
    this.source = ctx.createMediaStreamSource(this.stream);
    this.analyser = ctx.createAnalyser();
    this.analyser.fftSize = 2048;
    this.source.connect(this.analyser);
    this.frames = [];
    this.startedAt = ctx.currentTime;
    if (opts.record && typeof MediaRecorder !== 'undefined') {
      const types = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/webm'];
      this.mimeType = types.find((t) => MediaRecorder.isTypeSupported?.(t)) ?? '';
      this.recorder = new MediaRecorder(this.stream, this.mimeType ? { mimeType: this.mimeType, audioBitsPerSecond: 48000 } : undefined);
      this.chunks = [];
      this.recorder.ondataavailable = (e) => e.data.size && this.chunks.push(e.data);
      this.recorder.start(1000);
    }
    this.timer = window.setInterval(() => this.sample(), 1000 / FRAME_RATE);
  }

  private sample() {
    if (!this.analyser) return;
    const ctx = getAudioContext();
    this.analyser.getFloatTimeDomainData(this.buf);
    const level = rms(this.buf);
    let c: number | null = null;
    if (level > 0.01) {
      const hz = detectPitch(this.buf, ctx.sampleRate);
      if (hz) c = Math.round(hzToCents(hz, this.sa));
    }
    const f = { t: Math.round((ctx.currentTime - this.startedAt) * 100) / 100, c };
    this.frames.push(f);
    this.onFrame?.(f);
  }

  /** Stops the mic; resolves with the recorded audio when recording was on. */
  async stop(): Promise<Blob | null> {
    if (this.timer) window.clearInterval(this.timer);
    this.timer = null;
    let blob: Blob | null = null;
    if (this.recorder && this.recorder.state !== 'inactive') {
      blob = await new Promise<Blob>((resolve) => {
        this.recorder!.onstop = () => resolve(new Blob(this.chunks, { type: this.mimeType || 'audio/webm' }));
        this.recorder!.stop();
      });
    }
    this.recorder = null;
    this.source?.disconnect();
    this.stream?.getTracks().forEach((t) => t.stop());
    this.stream = null;
    return blob;
  }
}
