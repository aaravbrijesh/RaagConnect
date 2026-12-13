import { describe, it, expect } from 'vitest';
import { raagsForSystem, getRaag, raagDisplayName } from '@/lib/music/raags';
import { DEVIATION_DEFAULTS, clampDeviation, secondsPerBeat, raagForSystem } from '@/lib/practice/settings';
describe('practice preferences', () => {
  it('offers progressively stricter suggested defaults', () => {
    expect(DEVIATION_DEFAULTS).toEqual({ beginner: 45, intermediate: 30, advanced: 20 });
  });
  it('allows custom teacher tolerance between 10 and 75 cents', () => {
    expect(clampDeviation(10)).toBe(10); expect(clampDeviation(75)).toBe(75);
    expect(clampDeviation(5)).toBe(10); expect(clampDeviation(100)).toBe(75);
  });
  it('uses actual metronome beat durations', () => {
    expect(secondsPerBeat(60)).toBe(1); expect(secondsPerBeat(120)).toBe(0.5); expect(secondsPerBeat(30)).toBe(2);
  });
  it('shows native Hindustani raags only to Hindustani learners', () => {
    expect(raagsForSystem('hindustani').some(r => r.slug === 'yaman')).toBe(true);
    expect(raagsForSystem('carnatic').some(r => r.slug === 'yaman')).toBe(false);
  });
  it('shows native Carnatic ragas only to Carnatic learners', () => {
    expect(raagsForSystem('carnatic').some(r => r.slug === 'kambhoji')).toBe(true);
    expect(raagsForSystem('hindustani').some(r => r.slug === 'kambhoji')).toBe(false);
  });
  it('keeps a shared raga in each tradition with only its local name', () => {
    expect(raagsForSystem('carnatic').some(r => r.slug === 'kirwani')).toBe(true);
    expect(raagDisplayName(getRaag('kirwani')!, 'carnatic')).toBe('Keeravani');
  });
  it('switching tradition replaces an incompatible selection', () => {
    const slug = raagForSystem('yaman', 'carnatic');
    expect(slug).not.toBe('yaman'); expect(raagsForSystem('carnatic').some(r => r.slug === slug)).toBe(true);
  });
  it.each(['hindustani', 'carnatic'] as const)('sorts the complete %s catalog by local name', system => {
    const names = raagsForSystem(system).map(r => raagDisplayName(r, system));
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b, 'en', { sensitivity: 'base' })));
    expect(raagsForSystem(system).some(r => !r.core)).toBe(true);
  });
  it('resolves native names before cross-tradition aliases', () => {
    expect(getRaag('Kalyani')?.slug).toBe('kalyani');
  });
});
