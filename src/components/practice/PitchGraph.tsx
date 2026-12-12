import { useMemo, useRef, useState } from 'react';
import type { PitchFrame } from '@/lib/audio/mic';
import { swaraLabel, tokenForPitchClass, type System } from '@/lib/music/swaras';

interface Props {
  frames: PitchFrame[];
  /** Target notes as [startSec, endSec, cents] */
  targets?: [number, number, number][];
  /** A second line to compare against (teacher) */
  reference?: PitchFrame[];
  allowed?: Set<number>;
  marks?: { at: number; label: string }[];
  highlights?: { start: number; end: number }[];
  windowSec?: number; // visible width; undefined = whole take
  follow?: boolean;
  height?: number;
  system?: System;
  onSeek?: (t: number) => void;
}

/** Simple pitch graph: target notes in green, your voice in orange, teacher in blue-grey. */
export default function PitchGraph({ frames, targets = [], reference, allowed, marks = [], highlights = [], windowSec, follow, height = 220, system = 'hindustani', onSeek }: Props) {
  const [zoom, setZoom] = useState(1);
  const ref = useRef<SVGSVGElement>(null);
  const end = Math.max(frames[frames.length - 1]?.t ?? 0, reference?.[reference.length - 1]?.t ?? 0, targets[targets.length - 1]?.[1] ?? 0, 1);
  const span = windowSec ? windowSec : end / zoom;
  const [offset, setOffset] = useState(0);
  const t0 = follow ? Math.max(0, end - span) : Math.min(offset, Math.max(0, end - span));
  const vals = [...frames, ...(reference ?? [])].map((f) => f.c).filter((c): c is number => c !== null).concat(targets.map((t) => t[2]));
  const lo = Math.floor(Math.min(-300, ...vals.map((v) => v - 150)) / 100) * 100;
  const hi = Math.ceil(Math.max(1300, ...vals.map((v) => v + 150)) / 100) * 100;
  const W = 1000, H = height;
  const x = (t: number) => ((t - t0) / span) * W;
  const y = (c: number) => H - ((c - lo) / (hi - lo)) * H;
  const toPath = (fs: PitchFrame[]) => {
    let d = ''; let pen = false;
    for (const f of fs) {
      if (f.t < t0 - 0.2 || f.t > t0 + span + 0.2 || f.c === null) { pen = false; continue; }
      d += `${pen ? 'L' : 'M'}${x(f.t).toFixed(1)},${y(f.c).toFixed(1)}`; pen = true;
    }
    return d;
  };
  const voice = useMemo(() => toPath(frames), [frames, t0, span, lo, hi]); // eslint-disable-line react-hooks/exhaustive-deps
  const refPath = useMemo(() => (reference ? toPath(reference) : ''), [reference, t0, span, lo, hi]); // eslint-disable-line react-hooks/exhaustive-deps
  const grid: number[] = [];
  for (let c = lo; c <= hi; c += 100) grid.push(c);
  const click = (e: React.MouseEvent) => {
    if (!onSeek || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    onSeek(t0 + ((e.clientX - r.left) / r.width) * span);
  };
  const canZoom = !windowSec && !follow && end > 10;
  return (
    <div className="space-y-2">
      <svg ref={ref} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="w-full rounded-lg border bg-card touch-none" style={{ height }} onClick={click} role="img" aria-label="Pitch graph">
        {grid.map((c) => {
          const pc = ((Math.round(c / 100) % 12) + 12) % 12;
          const inRaag = !allowed || allowed.has(pc);
          return <g key={c}>
            <line x1={0} x2={W} y1={y(c)} y2={y(c)} stroke="hsl(var(--border))" strokeWidth={pc === 0 ? 1.5 : 0.6} strokeDasharray={inRaag ? undefined : '4 6'} />
            {inRaag && <text x={4} y={y(c) - 2} fontSize={11} fill="hsl(var(--muted-foreground))">{swaraLabel(tokenForPitchClass(pc), system, true)}</text>}
          </g>;
        })}
        {highlights.map((h, i) => <rect key={i} x={x(h.start)} width={Math.max(2, x(h.end) - x(h.start))} y={0} height={H} fill="hsl(var(--destructive) / 0.12)" />)}
        {targets.map(([a, b, c], i) => <rect key={i} x={x(a)} width={Math.max(2, x(b) - x(a) - 4)} y={y(c) - 6} height={12} rx={6} fill="hsl(var(--success) / 0.55)" />)}
        {refPath && <path d={refPath} fill="none" stroke="hsl(var(--foreground) / 0.45)" strokeWidth={3} strokeLinejoin="round" />}
        <path d={voice} fill="none" stroke="hsl(var(--primary))" strokeWidth={3} strokeLinejoin="round" />
        {marks.map((m, i) => <g key={i}><line x1={x(m.at)} x2={x(m.at)} y1={0} y2={H} stroke="hsl(var(--destructive))" strokeWidth={1.5} /><text x={x(m.at) + 3} y={14} fontSize={12} fill="hsl(var(--destructive))">{m.label}</text></g>)}
      </svg>
      <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
        {targets.length > 0 && <span className="flex items-center gap-1"><span className="inline-block h-2 w-4 rounded bg-success/60" /> Target</span>}
        <span className="flex items-center gap-1"><span className="inline-block h-1 w-4 rounded bg-primary" /> You</span>
        {reference && <span className="flex items-center gap-1"><span className="inline-block h-1 w-4 rounded bg-foreground/50" /> Teacher</span>}
        {canZoom && (
          <span className="ml-auto flex items-center gap-2">
            <button type="button" className="rounded border px-3 py-1" onClick={() => setZoom((z) => Math.max(1, z / 2))}>Zoom out</button>
            <button type="button" className="rounded border px-3 py-1" onClick={() => setZoom((z) => Math.min(32, z * 2))}>Zoom in</button>
            {zoom > 1 && <input type="range" min={0} max={Math.max(0, end - span)} step={0.5} value={t0} onChange={(e) => setOffset(Number(e.target.value))} aria-label="Scroll through the take" />}
          </span>
        )}
      </div>
    </div>
  );
}
