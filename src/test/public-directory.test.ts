import { describe, expect, it } from 'vitest';
import { formatEventDate, formatEventTime, isCompleteClassListing } from '@/lib/publicDirectory';

describe('public event dates and times', () => {
  it('shows the year on every event date', () => {
    expect(formatEventDate('2025-12-13')).toBe('Dec 13, 2025');
  });

  it('shows times in 12-hour format without seconds', () => {
    expect(formatEventTime('10:30:00')).toBe('10:30 AM');
    expect(formatEventTime('19:30:00')).toBe('7:30 PM');
  });
});

describe('complete class listings', () => {
  it('does not publish a class without a teacher name', () => {
    expect(isCompleteClassListing({ teacher_name: '', description: 'An experienced teacher offering weekly lessons.' })).toBe(false);
  });

  it('does not publish a class without a useful teacher bio', () => {
    expect(isCompleteClassListing({ teacher_name: 'Aarav Brijesh', description: 'accompaniment' })).toBe(false);
  });

  it('publishes a class with a teacher name and bio', () => {
    expect(isCompleteClassListing({ teacher_name: 'Aarav Brijesh', description: 'An experienced teacher offering weekly lessons.' })).toBe(true);
  });
});
