import type { Raag } from './raags';
import { parseSwara } from './swaras';

export type ExerciseId = 'listen-repeat' | 'sargam' | 'alankar' | 'phrase' | 'pakad-drill';
export type Level = 'beginner' | 'intermediate' | 'advanced';

export interface ExerciseInfo { id: ExerciseId | 'alaap' | 'bandish' | 'imitate'; title: string; carnaticTitle?: string; blurb: string; levels: Level[] }

export const EXERCISES: ExerciseInfo[] = [
  { id: 'listen-repeat', title: 'Listen & Repeat', blurb: 'Hear four notes. Sing them back.', levels: ['beginner', 'intermediate'] },
  { id: 'sargam', title: 'Sargam Ladder', carnaticTitle: 'Sarali Varisai', blurb: 'Up and down the raag, one note at a time.', levels: ['beginner', 'intermediate'] },
  { id: 'alankar', title: 'Alankar Patterns', carnaticTitle: 'Janta / Alankaram', blurb: 'Sa Re Ga, Re Ga Ma… on a loop.', levels: ['beginner', 'intermediate'] },
  { id: 'phrase', title: 'Sing a Phrase', blurb: 'Hear the pakad. Sing it back.', levels: ['beginner', 'intermediate'] },
  { id: 'alaap', title: 'Alaap Practice', carnaticTitle: 'Alapana Practice', blurb: 'Sing freely for 1–5 minutes with tanpura. See your whole pitch line.', levels: ['intermediate', 'advanced'] },
  { id: 'bandish', title: 'Bandish Practice', carnaticTitle: 'Kriti Practice', blurb: 'Chota and bada khayal with real tabla. Check your sam.', levels: ['intermediate', 'advanced'] },
  { id: 'pakad-drill', title: 'Pakad Drills', carnaticTitle: 'Phrase Drills', blurb: 'Longer 8–12 note phrases. See how close your line is.', levels: ['intermediate', 'advanced'] },
  { id: 'imitate', title: 'Imitate Your Teacher', blurb: 'Sing your teacher\'s phrase. See both lines side by side.', levels: ['intermediate', 'advanced'] },
];

/** Scale within one octave, ascending, using the raag's own notes (both variants included in order). */
export function scaleAscending(raag: Raag): string[] {
  const sorted = [...raag.notes].sort((a, b) => parseSwara(a).semitone - parseSwara(b).semitone);
  return [...sorted, 'S^'];
}

export function buildSequence(raag: Raag, exercise: ExerciseId, system: 'hindustani' | 'carnatic'): string[] {
  const up = scaleAscending(raag);
  switch (exercise) {
    case 'listen-repeat':
      return up.slice(0, 4);
    case 'sargam': {
      if (system === 'carnatic') {
        // Sarali varisai 1: full scale up and down
        return [...up, ...[...up].reverse().slice(1)];
      }
      return [...raag.aroh, ...raag.avroh.slice(1)];
    }
    case 'alankar': {
      const out: string[] = [];
      for (let i = 0; i + 2 < up.length; i++) out.push(up[i], up[i + 1], up[i + 2]);
      return out;
    }
    case 'phrase':
      return raag.pakad.slice(0, 6);
    case 'pakad-drill':
      return raag.longPhrase;
  }
}
