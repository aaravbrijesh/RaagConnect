export interface Raag {
  slug: string;
  name: string;
  devanagari: string;
  carnatic: string;
  thaat: string;
  /** Pitch-class tokens allowed in the raag (octave-less). */
  notes: string[];
  aroh: string[];
  avroh: string[];
  pakad: string[];
  /** Longer characteristic phrase for advanced drills (8–12 notes). */
  longPhrase: string[];
  vadi: string;
  samvadi: string;
  time: string;
  mood: string;
  /** Second tanpura string: P, m or N. */
  drone: 'P' | 'm' | 'N';
  core?: boolean;
}

const r = (s: string) => s.split(' ').filter(Boolean);

export const RAAGS: Raag[] = [
  { slug: 'yaman', name: 'Yaman', devanagari: 'यमन', carnatic: 'Kalyani', thaat: 'Kalyan', notes: r('S R G M P D N'),
    aroh: r('N_ R G M D N S^'), avroh: r('S^ N D P M G R S'), pakad: r('N_ R G R S'), longPhrase: r('N_ R G M G R S N_ D_ N_ R S'),
    vadi: 'G', samvadi: 'N', time: 'Early night', mood: 'Peaceful, devotional, romantic', drone: 'P', core: true },
  { slug: 'bhairavi', name: 'Bhairavi', devanagari: 'भैरवी', carnatic: 'Hanumatodi (same notes)', thaat: 'Bhairavi', notes: r('S r g m P d n'),
    aroh: r('S r g m P d n S^'), avroh: r('S^ n d P m g r S'), pakad: r('m g r g S r S'), longPhrase: r('S r g m P d P m g r g r S'),
    vadi: 'm', samvadi: 'S', time: 'Morning (often sung to close a concert)', mood: 'Devotional, tender, longing', drone: 'P', core: true },
  { slug: 'bilawal', name: 'Bilawal', devanagari: 'बिलावल', carnatic: 'Shankarabharanam', thaat: 'Bilawal', notes: r('S R G m P D N'),
    aroh: r('S R G m P D N S^'), avroh: r('S^ N D P m G R S'), pakad: r('G R G P D N S^'), longPhrase: r('G m R G P D N S^ N D P m G R S'),
    vadi: 'D', samvadi: 'G', time: 'Morning', mood: 'Bright, joyful', drone: 'P', core: true },
  { slug: 'kafi', name: 'Kafi', devanagari: 'काफ़ी', carnatic: 'Kharaharapriya', thaat: 'Kafi', notes: r('S R g m P D n'),
    aroh: r('S R g m P D n S^'), avroh: r('S^ n D P m g R S'), pakad: r('S R g m P'), longPhrase: r('S R g R m g R S n_ D_ P_ S'),
    vadi: 'P', samvadi: 'S', time: 'Night', mood: 'Playful, romantic (Holi, spring)', drone: 'P', core: true },
  { slug: 'khamaj', name: 'Khamaj', devanagari: 'खमाज', carnatic: 'Harikambhoji / Khamas', thaat: 'Khamaj', notes: r('S R G m P D n N'),
    aroh: r('S G m P D N S^'), avroh: r('S^ n D P m G R S'), pakad: r('n D m P D m G'), longPhrase: r('G m P D N S^ n D P m G R S'),
    vadi: 'G', samvadi: 'N', time: 'Night', mood: 'Romantic, light', drone: 'P', core: true },
  { slug: 'malkauns', name: 'Malkauns', devanagari: 'मालकौंस', carnatic: 'Hindolam', thaat: 'Bhairavi', notes: r('S g m d n'),
    aroh: r('n_ S g m d n S^'), avroh: r('S^ n d m g S'), pakad: r('m g m d n d m g S'), longPhrase: r('d_ n_ S g m g S n_ d_ n_ S'),
    vadi: 'm', samvadi: 'S', time: 'Late night', mood: 'Deep, meditative, serious', drone: 'm', core: true },
  { slug: 'bhairav', name: 'Bhairav', devanagari: 'भैरव', carnatic: 'Mayamalavagowla', thaat: 'Bhairav', notes: r('S r G m P d N'),
    aroh: r('S r G m P d N S^'), avroh: r('S^ N d P m G r S'), pakad: r('G m d P G m r S'), longPhrase: r('S G m P d P G m r r S'),
    vadi: 'd', samvadi: 'r', time: 'Dawn', mood: 'Serious, devotional', drone: 'P', core: true },
  { slug: 'desh', name: 'Desh', devanagari: 'देस', carnatic: 'Desh', thaat: 'Khamaj', notes: r('S R G m P D n N'),
    aroh: r('S R m P N S^'), avroh: r('S^ n D P m G R S'), pakad: r('R m P N S^ n D P'), longPhrase: r('R m P N S^ R^ n D P D m G R'),
    vadi: 'R', samvadi: 'P', time: 'Night (monsoon)', mood: 'Joyful, monsoon, patriotic', drone: 'P', core: true },
  { slug: 'bhimpalasi', name: 'Bhimpalasi', devanagari: 'भीमपलासी', carnatic: 'Abheri', thaat: 'Kafi', notes: r('S R g m P D n'),
    aroh: r('n_ S g m P n S^'), avroh: r('S^ n D P m g R S'), pakad: r('n_ S m g P m g R S'), longPhrase: r('n_ S g m P m g m g R S n_ S'),
    vadi: 'm', samvadi: 'S', time: 'Afternoon', mood: 'Longing, tender', drone: 'P', core: true },
  { slug: 'todi', name: 'Todi', devanagari: 'तोड़ी', carnatic: 'Shubhapantuvarali', thaat: 'Todi', notes: r('S r g M P d N'),
    aroh: r('S r g M d N S^'), avroh: r('S^ N d P M g r S'), pakad: r('d_ N_ S r g r S'), longPhrase: r('S r g r g M d M g r g r S'),
    vadi: 'd', samvadi: 'g', time: 'Late morning', mood: 'Serious, devotional', drone: 'P', core: true },
  { slug: 'darbari', name: 'Darbari Kanada', devanagari: 'दरबारी कान्हड़ा', carnatic: 'Darbari Kanada', thaat: 'Asavari', notes: r('S R g m P d n'),
    aroh: r('S R g m P d n S^'), avroh: r('S^ d n P m P g m R S'), pakad: r('g m R S d_ n_ S R S'), longPhrase: r('n_ S R g g m R S d_ n_ P_ S'),
    vadi: 'R', samvadi: 'P', time: 'Late night', mood: 'Grave, majestic', drone: 'P', core: true },
  { slug: 'bhupali', name: 'Bhupali', devanagari: 'भूपाली', carnatic: 'Mohanam', thaat: 'Kalyan', notes: r('S R G P D'),
    aroh: r('S R G P D S^'), avroh: r('S^ D P G R S'), pakad: r('G R S D_ S R G P G'), longPhrase: r('G R S D_ S R G P D P G R S'),
    vadi: 'G', samvadi: 'D', time: 'Evening', mood: 'Calm, devotional', drone: 'P', core: true },
  { slug: 'bageshree', name: 'Bageshree', devanagari: 'बागेश्री', carnatic: 'Sriranjani (close)', thaat: 'Kafi', notes: r('S R g m P D n'),
    aroh: r('S g m D n S^'), avroh: r('S^ n D m g R S'), pakad: r('S n_ D_ S m D n D m g R S'), longPhrase: r('S n_ D_ S m g m D n D m g R S'),
    vadi: 'm', samvadi: 'S', time: 'Night', mood: 'Longing, romantic', drone: 'm' },
  { slug: 'pahadi', name: 'Pahadi', devanagari: 'पहाड़ी', carnatic: 'Pahadi', thaat: 'Bilawal', notes: r('S R G m P D n'),
    aroh: r('S R G P D S^'), avroh: r('S^ D P G R S'), pakad: r('G R S D_ P_ D_ S'), longPhrase: r('S R G P G R S D_ P_ D_ S R S'),
    vadi: 'S', samvadi: 'P', time: 'Any time', mood: 'Folk, sweet', drone: 'P' },
  { slug: 'kedar', name: 'Kedar', devanagari: 'केदार', carnatic: 'Hamir Kalyani', thaat: 'Kalyan', notes: r('S R G m M P D N n'),
    aroh: r('S m P D P N D S^'), avroh: r('S^ N D P M P D P m R S'), pakad: r('S m m P D P M P D P m'), longPhrase: r('S m G P M P D P m R S'),
    vadi: 'm', samvadi: 'S', time: 'Night', mood: 'Bright, devotional', drone: 'P' },
  { slug: 'marwa', name: 'Marwa', devanagari: 'मारवा', carnatic: 'Gamanashrama', thaat: 'Marwa', notes: r('S r G M D N'),
    aroh: r('N_ r G M D N r^ S^'), avroh: r('r^ N D M G r S'), pakad: r('D_ N_ r G M D M G r S'), longPhrase: r('N_ r G M D N D M G r N_ D_ S'),
    vadi: 'r', samvadi: 'D', time: 'Sunset', mood: 'Restless, serious', drone: 'N' },
  { slug: 'puriya-dhanashree', name: 'Puriya Dhanashree', devanagari: 'पूरिया धनाश्री', carnatic: 'Kamavardhini', thaat: 'Purvi', notes: r('S r G M P d N'),
    aroh: r('N_ r G M P d N S^'), avroh: r('r^ N d P M G M r G r S'), pakad: r('N_ r G M P M G M r G r S'), longPhrase: r('M d N S^ N d P M G M r G r S'),
    vadi: 'P', samvadi: 'r', time: 'Sunset', mood: 'Devotional, poignant', drone: 'P' },
  { slug: 'shivranjani', name: 'Shivranjani', devanagari: 'शिवरंजनी', carnatic: 'Shivaranjani', thaat: 'Kafi', notes: r('S R g P D'),
    aroh: r('S R g P D S^'), avroh: r('S^ D P g R S'), pakad: r('D_ S R g R S'), longPhrase: r('S R g P D S^ D P g R S D_ S'),
    vadi: 'g', samvadi: 'D', time: 'Night', mood: 'Sad, pleading', drone: 'P' },
  { slug: 'durga', name: 'Durga', devanagari: 'दुर्गा', carnatic: 'Shuddha Saveri', thaat: 'Bilawal', notes: r('S R m P D'),
    aroh: r('S R m P D S^'), avroh: r('S^ D P m R S'), pakad: r('m P D m R D_ S'), longPhrase: r('S R m P D S^ D P m R S D_ S'),
    vadi: 'm', samvadi: 'S', time: 'Night', mood: 'Joyful, heroic', drone: 'P' },
  { slug: 'hamsadhwani', name: 'Hamsadhwani', devanagari: 'हंसध्वनि', carnatic: 'Hamsadhwani', thaat: 'Bilawal', notes: r('S R G P N'),
    aroh: r('S R G P N S^'), avroh: r('S^ N P G R S'), pakad: r('N_ S R G P G R S'), longPhrase: r('S R G P N S^ N P G R S N_ S'),
    vadi: 'G', samvadi: 'N', time: 'Evening', mood: 'Bright, auspicious', drone: 'P' },
  { slug: 'charukeshi', name: 'Charukeshi', devanagari: 'चारुकेशी', carnatic: 'Charukesi', thaat: '—', notes: r('S R G m P d n'),
    aroh: r('S R G m P d n S^'), avroh: r('S^ n d P m G R S'), pakad: r('d P m G R G m'), longPhrase: r('S R G m P d n d P m G R S'),
    vadi: 'P', samvadi: 'S', time: 'Evening', mood: 'Longing, tender', drone: 'P' },
  { slug: 'jaunpuri', name: 'Jaunpuri', devanagari: 'जौनपुरी', carnatic: 'Natabhairavi', thaat: 'Asavari', notes: r('S R g m P d n'),
    aroh: r('S R m P d n S^'), avroh: r('S^ n d P m g R S'), pakad: r('m P n d P m P g R m P'), longPhrase: r('S R m P d n S^ n d P m g R S'),
    vadi: 'd', samvadi: 'g', time: 'Late morning', mood: 'Serious, gentle', drone: 'P' },
  { slug: 'multani', name: 'Multani', devanagari: 'मुलतानी', carnatic: '—', thaat: 'Todi', notes: r('S r g M P d N'),
    aroh: r('N_ S g M P N S^'), avroh: r('S^ N d P M g r S'), pakad: r('N_ S M g P M g r S'), longPhrase: r('N_ S g M P N S^ N d P M g r S'),
    vadi: 'P', samvadi: 'S', time: 'Afternoon', mood: 'Intense, longing', drone: 'P' },
  { slug: 'brindavani-sarang', name: 'Brindavani Sarang', devanagari: 'वृंदावनी सारंग', carnatic: 'Madhyamavati (close)', thaat: 'Kafi', notes: r('S R m P n N'),
    aroh: r('N_ S R m P N S^'), avroh: r('S^ n P m R S'), pakad: r('N_ S R m R P m R S'), longPhrase: r('N_ S R m P N S^ n P m R S'),
    vadi: 'R', samvadi: 'P', time: 'Midday', mood: 'Bright, cooling', drone: 'P' },
];

export const CORE_RAAGS = RAAGS.filter((r) => r.core);

export function getRaag(slug: string | undefined | null): Raag | undefined {
  if (!slug) return undefined;
  const s = slug.toLowerCase();
  return RAAGS.find((r) => r.slug === s || r.name.toLowerCase() === s || r.carnatic.toLowerCase().startsWith(s));
}

export function raagDisplayName(raag: Raag, system: 'hindustani' | 'carnatic') {
  return system === 'carnatic' ? raag.carnatic.split(' (')[0].split(' / ')[0] : raag.name;
}

/** Note set in pitch-class form */
export function raagPitchClasses(raag: Raag): Set<number> {
  const map: Record<string, number> = { S: 0, r: 1, R: 2, g: 3, G: 4, m: 5, M: 6, P: 7, d: 8, D: 9, n: 10, N: 11 };
  return new Set(raag.notes.map((n) => map[n]));
}
