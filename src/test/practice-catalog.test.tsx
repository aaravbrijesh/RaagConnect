import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { ReactNode } from 'react';
import PracticeControls from '@/components/practice/PracticeControls';
import { raagsForSystem, raagDisplayName } from '@/lib/music/raags';

vi.mock('@/lib/audio/tanpura', () => ({ hasRealisticTanpura: () => false }));
vi.mock('@/components/practice/DeviationControl', () => ({ default: () => null }));
vi.mock('@/components/practice/TempoControl', () => ({ default: () => null }));
vi.mock('@/components/ui/select', () => ({
  Select: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  SelectContent: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  SelectTrigger: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  SelectValue: () => null,
  SelectItem: ({ children, value }: { children: ReactNode; value: string }) => <option value={value}>{children}</option>,
}));

afterEach(cleanup);
describe('practice raag availability', () => {
  for (const system of ['hindustani', 'carnatic'] as const) {
    it.each(['beginner', 'intermediate', 'advanced'] as const)(`shows every ${system} raag at %s level`, level => {
      const catalog = raagsForSystem(system);
      render(<PracticeControls s={{ system, level, raag: catalog[0].slug, sa: 'C', tanpuraOn: false, tanpuraStyle: 'light', bpm: 60, deviation: 45 }} update={vi.fn()} tanpura={{ playing: false, toggle: vi.fn() }} />);
      const raagSlugs = new Set(catalog.map(r => r.slug));
      const options = screen.getAllByRole('option').filter(option => raagSlugs.has(option.getAttribute('value')!));
      expect(options.map(option => option.getAttribute('value'))).toEqual(catalog.map(r => r.slug));
      expect(options.map(option => option.textContent)).toEqual(catalog.map(r => raagDisplayName(r, system)));
    });
  }
});