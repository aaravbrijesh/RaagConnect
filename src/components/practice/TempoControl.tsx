import { Slider } from '@/components/ui/slider';
import type { PracticeSettings } from '@/hooks/usePracticeSettings';
export default function TempoControl({ s, update, disabled = false }: { s: PracticeSettings; update: (p: Partial<PracticeSettings>) => void; disabled?: boolean }) {
  return <div className="space-y-3"><p className="text-sm font-medium">Metronome speed: {s.bpm} BPM <span className="font-normal text-muted-foreground">({Number((s.bpm / 60).toFixed(2))} beats/second)</span></p><Slider aria-label="Metronome speed" value={[s.bpm]} min={30} max={180} step={5} disabled={disabled} onValueChange={([bpm]) => update({ bpm })} /><p className="text-xs text-muted-foreground">One note per beat. BPM means beats per minute.</p></div>;
}
