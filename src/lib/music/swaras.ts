// Swara tokens: S r R g G m M P d D n N. Suffix "_" = lower octave, "^" = upper octave.
export type System = 'hindustani' | 'carnatic';

export const SWARA_SEMITONE: Record<string, number> = {
  S: 0, r: 1, R: 2, g: 3, G: 4, m: 5, M: 6, P: 7, d: 8, D: 9, n: 10, N: 11,
};

const HINDUSTANI_LABEL: Record<string, string> = {
  S: 'Sa', r: 'komal Re', R: 'Re', g: 'komal Ga', G: 'Ga', m: 'Ma', M: 'teevra Ma',
  P: 'Pa', d: 'komal Dha', D: 'Dha', n: 'komal Ni', N: 'Ni',
};
const HINDUSTANI_SHORT: Record<string, string> = {
  S: 'Sa', r: 'Re♭', R: 'Re', g: 'Ga♭', G: 'Ga', m: 'Ma', M: 'Ma♯', P: 'Pa', d: 'Dha♭', D: 'Dha', n: 'Ni♭', N: 'Ni',
};
const CARNATIC_LABEL: Record<string, string> = {
  S: 'Sa', r: 'Ri1', R: 'Ri2', g: 'Ga2', G: 'Ga3', m: 'Ma1', M: 'Ma2',
  P: 'Pa', d: 'Da1', D: 'Da2', n: 'Ni2', N: 'Ni3',
};
const SEMITONE_TO_TOKEN = ['S', 'r', 'R', 'g', 'G', 'm', 'M', 'P', 'd', 'D', 'n', 'N'];

export const SA_OPTIONS = ['A', 'A#', 'B', 'C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#'] as const;
export type SaName = (typeof SA_OPTIONS)[number];

// Sa frequencies chosen in a comfortable singing range (A2..G#3).
const SA_FREQ: Record<SaName, number> = {
  A: 220, 'A#': 233.08, B: 246.94, C: 130.81, 'C#': 138.59, D: 146.83, 'D#': 155.56,
  E: 164.81, F: 174.61, 'F#': 185.0, G: 196.0, 'G#': 207.65,
};
export function saFrequency(sa: SaName): number {
  return SA_FREQ[sa] ?? 130.81;
}

export interface ParsedSwara { token: string; base: string; octave: number; semitone: number }

export function parseSwara(token: string): ParsedSwara {
  const base = token[0];
  const octave = token.endsWith('_') ? -1 : token.endsWith('^') ? 1 : 0;
  return { token, base, octave, semitone: SWARA_SEMITONE[base] + octave * 12 };
}

export function swaraFrequency(token: string, sa: SaName): number {
  return saFrequency(sa) * Math.pow(2, parseSwara(token).semitone / 12);
}

export function swaraLabel(token: string, system: System = 'hindustani', short = false): string {
  const { base, octave } = parseSwara(token);
  const map = system === 'carnatic' ? CARNATIC_LABEL : short ? HINDUSTANI_SHORT : HINDUSTANI_LABEL;
  const name = map[base] ?? base;
  if (octave === -1) return short ? `${name}·` : `low ${name}`;
  if (octave === 1) return short ? `${name}'` : `high ${name}`;
  return name;
}

/** Pitch class (0..11) → token, octave-less */
export function tokenForPitchClass(pc: number): string {
  return SEMITONE_TO_TOKEN[((pc % 12) + 12) % 12];
}

/** Hz → cents above Sa (may be negative / multi-octave) */
export function hzToCents(hz: number, sa: SaName): number {
  return 1200 * Math.log2(hz / saFrequency(sa));
}
