/** Each beat is a list of strokes splitting the beat evenly. "-" is a rest. */
export interface Taal { id: string; name: string; beats: number; vibhag: number[]; khali: number[]; theka: string[][] }

const b = (s: string) => s.split(' ').map((x) => x.split('+'));

export const TAALS: Taal[] = [
  { id: 'teentaal', name: 'Teentaal', beats: 16, vibhag: [1, 5, 9, 13], khali: [9],
    theka: b('Dha Dhin Dhin Dha Dha Dhin Dhin Dha Dha Tin Tin Ta Ta Dhin Dhin Dha') },
  { id: 'ektaal', name: 'Ektaal', beats: 12, vibhag: [1, 3, 5, 7, 9, 11], khali: [3, 7],
    theka: b('Dhin Dhin Dha+Ge Ti+Ra+Ki+Ta Tu Na Kat Ta Dha+Ge Ti+Ra+Ki+Ta Dhin Na') },
  { id: 'jhumra', name: 'Jhumra', beats: 14, vibhag: [1, 4, 8, 11], khali: [8],
    theka: b('Dhin -+Dha Ti+Ra+Ki+Ta Dhin Dhin Dha+Ge Ti+Ra+Ki+Ta Tin -+Ta Ti+Ra+Ki+Ta Dhin Dhin Dha+Ge Ti+Ra+Ki+Ta') },
  { id: 'rupak', name: 'Rupak', beats: 7, vibhag: [1, 4, 6], khali: [1],
    theka: b('Tin Tin Na Dhi Na Dhi Na') },
  { id: 'keherwa', name: 'Keherwa', beats: 8, vibhag: [1, 5], khali: [5],
    theka: b('Dha Ge Na Ti Na Ka Dhi Na') },
  { id: 'dadra', name: 'Dadra', beats: 6, vibhag: [1, 4], khali: [4],
    theka: b('Dha Dhi Na Dha Ti Na') },
];

export function getTaal(id: string) { return TAALS.find((t) => t.id === id) ?? TAALS[0]; }

/** Sam is beat 1, except Rupak, where the cycle starts on khali (still beat 1). */
export const LAYA_LABEL: Record<string, string> = { vilambit: 'Vilambit (slow)', madhya: 'Madhya (medium)', drut: 'Drut (fast)' };
