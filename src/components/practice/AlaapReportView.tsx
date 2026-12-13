import type { AlaapReport } from '@/lib/practice/analysis';
import { swaraLabel, type System } from '@/lib/music/swaras';
import { raagDisplayName } from '@/lib/music/raags';
import type { Raag } from '@/lib/music/raags';
import { Badge } from '@/components/ui/badge';

export const fmt = (t: number) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;

export default function AlaapReportView({ r, raag, system, deviation = 45, onSeek }: { r: AlaapReport; raag: Raag; system: System; deviation?: number; onSeek?: (t: number) => void }) {
  const max = Math.max(1, ...r.histogram.map((h) => h.seconds));
  const At = ({ t }: { t: number }) => onSeek ? <button type="button" className="font-mono underline" onClick={() => onSeek(t)}>{fmt(t)}</button> : <span className="font-mono">{fmt(t)}</span>;
  return (
    <div className="space-y-5">
      <div className="rounded-2xl border bg-card p-5">
        <p className="text-2xl font-bold">In-raag: {r.inRaagPct}% of the time, {r.outOfRaag.length} out-of-raag touch{r.outOfRaag.length === 1 ? '' : 'es'}</p>
        <p className="text-sm text-muted-foreground mt-1">{fmt(r.durationSec)} recorded · {fmt(r.voicedSec)} of singing</p>
        <Badge variant="secondary" className="mt-3">Teacher review needed — the app can't judge beauty, rasa or artistry.</Badge>
      </div>

      {r.focus.length > 0 && (
        <section className="rounded-2xl border bg-card p-5 space-y-2">
          <h3 className="font-semibold">Two moments to work on</h3>
          {r.focus.map((f, i) => <p key={i}><At t={f.at} /> — {f.text}</p>)}
        </section>
      )}

      <section className="rounded-2xl border bg-card p-5 space-y-3">
        <h3 className="font-semibold">Which notes you used</h3>
        <div className="flex items-end gap-2 h-40">
          {r.histogram.map((h) => (
            <div key={h.token} className="flex-1 flex flex-col items-center justify-end gap-1 h-full">
              <span className="text-xs text-muted-foreground">{h.seconds}s</span>
              <div className={`w-full rounded-t ${h.inRaag ? 'bg-primary' : 'bg-destructive/70'}`} style={{ height: `${(h.seconds / max) * 100}%`, minHeight: 2 }} />
              <span className={`text-xs ${h.inRaag ? '' : 'text-destructive font-semibold'}`}>{swaraLabel(h.token, system, true)}</span>
            </div>
          ))}
        </div>
        <p className="text-xs text-muted-foreground">Coloured bars are notes in {raagDisplayName(raag, system)}. Red bars are notes the raag doesn't use.</p>
      </section>

      <section className="grid gap-3 sm:grid-cols-2">
        {system === 'hindustani' && <div className="rounded-2xl border bg-card p-5">
          <h3 className="font-semibold">Vadi & samvadi</h3>
          <p className="mt-1">{swaraLabel(raag.vadi, system)} (vadi): {r.vadiPct}% of held time — your #{r.vadiRank} note.</p>
          <p>{swaraLabel(raag.samvadi, system)} (samvadi): {r.samvadiPct}%.</p>
        </div>}
        <div className="rounded-2xl border bg-card p-5">
          <h3 className="font-semibold">{system === 'carnatic' ? 'Reference phrase' : 'Pakad'}</h3>
          <p className="mt-1">{r.pakadUsed ? `You sang the reference phrase (${raag.pakad.map((t) => swaraLabel(t, system, true)).join(' ')}).` : `You didn't sing the full phrase yet — you got ${r.pakadPartial}% of it in a row.`}</p>
        </div>
      </section>

      {r.outOfRaag.length > 0 && (
        <section className="rounded-2xl border bg-card p-5 space-y-1">
          <h3 className="font-semibold">Out-of-raag touches</h3>
          {r.outOfRaag.map((o, i) => <p key={i}><At t={o.at} /> — you touched {swaraLabel(o.token, system)}, not in {raagDisplayName(raag, system)} ({o.seconds}s)</p>)}
        </section>
      )}

      <section className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border bg-card p-5 space-y-1">
          <h3 className="font-semibold">Long holds</h3>
          {r.holds.length === 0 && <p className="text-sm text-muted-foreground">No notes held longer than 1.5 seconds.</p>}
          {r.holds.slice(0, 8).map((h, i) => <p key={i} className="text-sm"><At t={h.at} /> {swaraLabel(h.token, system)} for {h.seconds}s — {h.wobble <= Math.max(30, deviation) ? 'steady' : 'wavering'}</p>)}
        </div>
        <div className="rounded-2xl border bg-card p-5 space-y-1">
          <h3 className="font-semibold">{system === 'carnatic' ? 'Glides' : 'Meend (glides)'}</h3>
          {r.glides.length === 0 && <p className="text-sm text-muted-foreground">No clear glides found.</p>}
          {r.glides.slice(0, 8).map((g, i) => <p key={i} className="text-sm"><At t={g.at} /> {swaraLabel(g.from, system, true)} → {swaraLabel(g.to, system, true)} — {g.smooth ? 'clean' : 'shaky'}</p>)}
        </div>
      </section>
    </div>
  );
}
