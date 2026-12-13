import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { raagsForSystem, raagDisplayName } from '@/lib/music/raags';
import { SA_OPTIONS, type SaName } from '@/lib/music/swaras';
import { hasRealisticTanpura } from '@/lib/audio/tanpura';
import type { PracticeSettings } from '@/hooks/usePracticeSettings';
import DeviationControl from './DeviationControl';
import TempoControl from './TempoControl';
import { Volume2, VolumeX } from 'lucide-react';

interface Props { s: PracticeSettings; update: (p: Partial<PracticeSettings>) => void; tanpura: { playing: boolean; toggle: () => void }; compact?: boolean; allRaags?: boolean; freeSinging?: boolean; disabled?: boolean }

export default function PracticeControls({ s, update, tanpura, compact, allRaags, freeSinging, disabled }: Props) {
  const candidates = raagsForSystem(s.system);
  const core = candidates.filter(r => r.core);
  const list = allRaags || !core.length ? candidates : candidates.filter(r => r.core || r.slug === s.raag);
  const realistic = hasRealisticTanpura(s.sa);
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <div className="space-y-1.5">
          <Label>Tradition</Label>
          <Select value={s.system} onValueChange={(v) => update({ system: v as PracticeSettings['system'] })}>
            <SelectTrigger disabled={disabled} aria-label="Tradition" className="h-12 text-base"><SelectValue /></SelectTrigger>
            <SelectContent><SelectItem value="hindustani">Hindustani</SelectItem><SelectItem value="carnatic">Carnatic</SelectItem></SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label>Raag</Label>
          <Select value={s.raag} onValueChange={(v) => update({ raag: v })}>
            <SelectTrigger disabled={disabled} aria-label="Raag" className="h-12 text-base"><SelectValue /></SelectTrigger>
            <SelectContent>{list.map((r) => <SelectItem key={r.slug} value={r.slug}>{raagDisplayName(r, s.system)}</SelectItem>)}</SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label>Sa (shruti)</Label>
          <Select value={s.sa} onValueChange={(v) => update({ sa: v as SaName })}>
            <SelectTrigger disabled={disabled} aria-label="Sa (shruti)" className="h-12 text-base"><SelectValue /></SelectTrigger>
            <SelectContent>{SA_OPTIONS.map((n) => <SelectItem key={n} value={n}>{n}</SelectItem>)}</SelectContent>
          </Select>
        </div>
      </div>
      <div className="rounded-xl border bg-card p-4 space-y-3">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Button type="button" size="lg" variant={tanpura.playing ? 'default' : 'outline'} className="h-12 w-full gap-2 sm:w-auto" onClick={tanpura.toggle}>
            {tanpura.playing ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
            Tanpura {tanpura.playing ? 'on' : 'off'}
          </Button>
          <div className="flex items-center gap-2 text-sm">
            <span className={s.tanpuraStyle === 'light' || !realistic ? 'font-medium' : 'text-muted-foreground'}>Light</span>
            <Switch checked={s.tanpuraStyle === 'realistic' && realistic} disabled={!realistic} onCheckedChange={(v) => update({ tanpuraStyle: v ? 'realistic' : 'light' })} aria-label="Realistic tanpura" />
            <span className={s.tanpuraStyle === 'realistic' && realistic ? 'font-medium' : 'text-muted-foreground'}>Realistic</span>
          </div>
        </div>
        {!realistic && !compact && <p className="text-xs text-muted-foreground">Realistic (recorded) tanpura is coming soon for this Sa. You're hearing the light tanpura.</p>}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <DeviationControl s={s} update={update} disabled={disabled} />
          {!freeSinging && <TempoControl s={s} update={update} disabled={disabled} />}
        </div>
      </div>
    </div>
  );
}
