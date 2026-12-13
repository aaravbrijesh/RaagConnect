import { Info } from 'lucide-react';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { DEVIATION_DEFAULTS } from '@/lib/practice/settings';
import type { PracticeSettings } from '@/hooks/usePracticeSettings';
export default function DeviationControl({ s, update, disabled = false }: { s: PracticeSettings; update: (p: Partial<PracticeSettings>) => void; disabled?: boolean }) {
  return <div className="space-y-2">
    <div className="flex items-center justify-between gap-2"><span className="text-sm font-medium">Allowed deviation: ±{s.deviation} cents</span>
      <Popover><PopoverTrigger asChild><Button type="button" variant="ghost" size="icon" className="h-11 w-11 shrink-0" aria-label="What does deviation mean?"><Info className="h-4 w-4" /></Button></PopoverTrigger>
        <PopoverContent className="w-80 max-w-[calc(100vw-2rem)] space-y-3"><h3 className="font-semibold">Room for a human voice</h3><p className="text-sm">Deviation is how far above or below the target pitch your voice may settle. 100 cents is one semitone. ±45 means up to 45 cents either way counts as in tune.</p><p className="text-sm">Suggested starting points: Beginner ±45, Intermediate ±30, Advanced ±20 cents. Choosing a level applies its default; you or your teacher can then choose anything from ±10 to ±75.</p><p className="text-sm">These are practice settings, not universal rules for besura or apashruti. Shruti, meend, and gamakas need your teacher’s judgment. In note exercises, we ignore the first 120 ms of each held-note segment and allow natural wavering.</p></PopoverContent>
      </Popover>
    </div>
    <Slider aria-label="Allowed pitch deviation" value={[s.deviation]} min={10} max={75} step={5} disabled={disabled} onValueChange={([deviation]) => update({ deviation })} />
    <div className="flex items-center justify-between text-xs text-muted-foreground"><span>Stricter</span><button type="button" disabled={disabled} className="min-h-11 px-2 underline" onClick={() => update({ deviation: DEVIATION_DEFAULTS[s.level] })}>Reset to {s.level} default</button><span>More forgiving</span></div>
  </div>;
}
