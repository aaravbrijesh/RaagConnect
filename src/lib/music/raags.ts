export interface Raag {
  system?: 'hindustani' | 'carnatic';
  shared?: boolean;
  otherName?: string;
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
  { shared: true, slug: 'hamsadhwani', name: 'Hamsadhwani', devanagari: 'हंसध्वनि', carnatic: 'Hamsadhwani', thaat: 'Bilawal', notes: r('S R G P N'),
    aroh: r('S R G P N S^'), avroh: r('S^ N P G R S'), pakad: r('N_ S R G P G R S'), longPhrase: r('S R G P N S^ N P G R S N_ S'),
    vadi: 'G', samvadi: 'N', time: 'Evening', mood: 'Bright, auspicious', drone: 'P' },
  { shared: true, slug: 'charukeshi', name: 'Charukeshi', devanagari: 'चारुकेशी', carnatic: 'Charukesi', thaat: '—', notes: r('S R G m P d n'),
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
  { slug: 'bihag', name: 'Bihag', devanagari: 'बिहाग', carnatic: 'Behag', thaat: 'Bilawal', notes: r('S R G m M P D N'),
    aroh: r('N_ S G m P N S^'), avroh: r('S^ N D P M P G m G R S'), pakad: r('N_ S G m P M P G m G'), longPhrase: r('G m P N S^ N D P M P G m G R S'),
    vadi: 'G', samvadi: 'N', time: 'Late night', mood: 'Romantic, joyful', drone: 'P' },
  { slug: 'alhaiya-bilawal', name: 'Alhaiya Bilawal', devanagari: 'अल्हैया बिलावल', carnatic: '—', thaat: 'Bilawal', notes: r('S R G m P D n N'),
    aroh: r('S R G P D N S^'), avroh: r('S^ N D P D n D P m G R S'), pakad: r('G R G P D N S^'), longPhrase: r('G P D N S^ N D P D n D P m G R S'),
    vadi: 'D', samvadi: 'G', time: 'Morning', mood: 'Bright, cheerful', drone: 'P' },
  { slug: 'asavari', name: 'Asavari', devanagari: 'आसावरी', carnatic: 'Natabhairavi (close)', thaat: 'Asavari', notes: r('S R g m P d n'),
    aroh: r('S R m P d S^'), avroh: r('S^ n d P m g R S'), pakad: r('R m P n d P'), longPhrase: r('S R m P d S^ n d P m g R S'),
    vadi: 'd', samvadi: 'g', time: 'Late morning', mood: 'Renunciation, gentle sadness', drone: 'P' },
  { slug: 'jaijaiwanti', name: 'Jaijaiwanti', devanagari: 'जयजयवंती', carnatic: 'Dwijavanthi', thaat: 'Khamaj', notes: r('S R g G m P D n N'),
    aroh: r('S D_ n_ R G m P N S^'), avroh: r('S^ n D P D m R g R S'), pakad: r('R g R S n_ D_ P_ R'), longPhrase: r('R G m P N S^ n D P m G R g R S'),
    vadi: 'R', samvadi: 'P', time: 'Night', mood: 'Devotional, romantic', drone: 'P' },
  { slug: 'ahir-bhairav', name: 'Ahir Bhairav', devanagari: 'अहीर भैरव', carnatic: 'Chakravakam', thaat: 'Bhairav', notes: r('S r G m P D n'),
    aroh: r('S r G m P D n S^'), avroh: r('S^ n D P m G r S'), pakad: r('G m r S D_ n_ r S'), longPhrase: r('S r G m P D n D P m G r S'),
    vadi: 'm', samvadi: 'S', time: 'Dawn', mood: 'Tender, devotional', drone: 'P' },
  { slug: 'bairagi', name: 'Bairagi', devanagari: 'बैरागी', carnatic: 'Revati', thaat: 'Bhairav', notes: r('S r m P n'),
    aroh: r('S r m P n S^'), avroh: r('S^ n P m r S'), pakad: r('m P n P m r S'), longPhrase: r('S r m P n S^ n P m r S n_ S'),
    vadi: 'm', samvadi: 'S', time: 'Dawn', mood: 'Ascetic, meditative', drone: 'm' },
  { slug: 'shankara', name: 'Shankara', devanagari: 'शंकरा', carnatic: '—', thaat: 'Bilawal', notes: r('S R G P D N'),
    aroh: r('S G P N D S^'), avroh: r('S^ N P G P R G S'), pakad: r('G P N D S^ N P G'), longPhrase: r('S G P N D S^ N P G P R G S'),
    vadi: 'G', samvadi: 'N', time: 'Late night', mood: 'Majestic, heroic', drone: 'P' },
  { slug: 'tilak-kamod', name: 'Tilak Kamod', devanagari: 'तिलक कामोद', carnatic: '—', thaat: 'Khamaj', notes: r('S R G m P D n N'),
    aroh: r('P_ N_ S R G S R m P N S^'), avroh: r('S^ P D m G S R G S N_'), pakad: r('P_ N_ S R G S'), longPhrase: r('R m P N S^ P D m G S R G S N_ S'),
    vadi: 'R', samvadi: 'P', time: 'Night', mood: 'Light, lyrical', drone: 'P' },
  { slug: 'rageshri', name: 'Rageshri', devanagari: 'रागेश्री', carnatic: '—', thaat: 'Khamaj', notes: r('S R G m D n N'),
    aroh: r('S G m D N S^'), avroh: r('S^ n D m G R S'), pakad: r('G m D n D m G R S'), longPhrase: r('S G m D N S^ n D m G m R S'),
    vadi: 'G', samvadi: 'n', time: 'Night', mood: 'Romantic, serene', drone: 'm' },
  { slug: 'miyan-ki-malhar', name: 'Miyan ki Malhar', devanagari: 'मियाँ की मल्हार', carnatic: '—', thaat: 'Kafi', notes: r('S R g m P D n N'),
    aroh: r('S R P m R P n D N S^'), avroh: r('S^ n P m P g m R S'), pakad: r('R P m R n_ D_ N_ S'), longPhrase: r('m R P n D N S^ n P m P g m R S'),
    vadi: 'm', samvadi: 'S', time: 'Night (monsoon)', mood: 'Grave, monsoon', drone: 'P' },
  { slug: 'gaud-malhar', name: 'Gaud Malhar', devanagari: 'गौड़ मल्हार', carnatic: '—', thaat: 'Khamaj', notes: r('S R G m P D n N'),
    aroh: r('S R G m P D N S^'), avroh: r('S^ n D P m G m R S'), pakad: r('m R G m P m G m R S'), longPhrase: r('S R G m P D N S^ n D P m G m R S'),
    vadi: 'm', samvadi: 'S', time: 'Night (monsoon)', mood: 'Joyful, monsoon', drone: 'P' },
  { slug: 'deshkar', name: 'Deshkar', devanagari: 'देसकार', carnatic: '—', thaat: 'Bilawal', notes: r('S R G P D'),
    aroh: r('S R G P D S^'), avroh: r('S^ D P G P D P G R S'), pakad: r('D P G P D S^'), longPhrase: r('G P D S^ D P G P D P G R S'),
    vadi: 'D', samvadi: 'G', time: 'Morning', mood: 'Bright, lively', drone: 'P' },
  { slug: 'shuddha-kalyan', name: 'Shuddha Kalyan', devanagari: 'शुद्ध कल्याण', carnatic: 'Mohana Kalyani', thaat: 'Kalyan', notes: r('S R G M P D N'),
    aroh: r('S R G P D S^'), avroh: r('S^ N D P M G R S'), pakad: r('G R S N_ D_ P_ S G R P R S'), longPhrase: r('G R G P D S^ N D P M G R S'),
    vadi: 'G', samvadi: 'D', time: 'Evening', mood: 'Peaceful, serious', drone: 'P' },
  { slug: 'puriya', name: 'Puriya', devanagari: 'पूरिया', carnatic: '—', thaat: 'Marwa', notes: r('S r G M D N'),
    aroh: r('N_ r G M D N S^'), avroh: r('S^ N D M G r S'), pakad: r('N_ r G M G r S'), longPhrase: r('G M D N S^ N D M G M r G r S'),
    vadi: 'G', samvadi: 'N', time: 'Sunset', mood: 'Calm, meditative', drone: 'N' },
  { slug: 'sohini', name: 'Sohini', devanagari: 'सोहनी', carnatic: '—', thaat: 'Marwa', notes: r('S r G M D N'),
    aroh: r('S G M D N S^'), avroh: r('S^ N D G M D G M G r S'), pakad: r('S^ N D N D G M D N S^'), longPhrase: r('G M D N S^ r^ S^ N D G M G r S'),
    vadi: 'D', samvadi: 'G', time: 'Pre-dawn', mood: 'Restless, romantic', drone: 'N' },
  { slug: 'gujari-todi', name: 'Gujari Todi', devanagari: 'गुजरी तोड़ी', carnatic: '—', thaat: 'Todi', notes: r('S r g M d N'),
    aroh: r('S r g M d N S^'), avroh: r('S^ N d M g r S'), pakad: r('d M g r g r S'), longPhrase: r('S r g M d N S^ N d M g r S'),
    vadi: 'd', samvadi: 'r', time: 'Morning', mood: 'Serious, devotional', drone: 'N' },
  { slug: 'madhuvanti', name: 'Madhuvanti', devanagari: 'मधुवंती', carnatic: 'Dharmavati', thaat: 'Todi', notes: r('S R g M P D N'),
    aroh: r('N_ S g M P N S^'), avroh: r('S^ N D P M g R S'), pakad: r('M g R S N_ S g M P'), longPhrase: r('N_ S g M P N S^ N D P M g R S'),
    vadi: 'P', samvadi: 'S', time: 'Afternoon', mood: 'Sweet, longing', drone: 'P' },
  { slug: 'kalavati', name: 'Kalavati', devanagari: 'कलावती', carnatic: 'Valaji', thaat: 'Khamaj', notes: r('S G P D n'),
    aroh: r('S G P D n S^'), avroh: r('S^ n D P G S'), pakad: r('P D n D P G S'), longPhrase: r('S G P D n S^ n D P G P G S'),
    vadi: 'P', samvadi: 'S', time: 'Night', mood: 'Romantic, playful', drone: 'P' },
  { slug: 'jog', name: 'Jog', devanagari: 'जोग', carnatic: '—', thaat: 'Kafi', notes: r('S g G m P n'),
    aroh: r('S G m P n S^'), avroh: r('S^ n P m G m g S'), pakad: r('G m P n P m G m g S'), longPhrase: r('S G m P n S^ n P m G m g S'),
    vadi: 'S', samvadi: 'm', time: 'Late night', mood: 'Longing, serious', drone: 'm' },
  { slug: 'hameer', name: 'Hameer', devanagari: 'हमीर', carnatic: '—', thaat: 'Kalyan', notes: r('S R G m M P D N'),
    aroh: r('S R S G m N D S^'), avroh: r('S^ N D P M P D P G m R S'), pakad: r('G m N D P'), longPhrase: r('S G m P G m N D S^ N D P G m R S'),
    vadi: 'D', samvadi: 'G', time: 'Night', mood: 'Bold, heroic', drone: 'P' },
  { slug: 'chhayanat', name: 'Chhayanat', devanagari: 'छायानट', carnatic: '—', thaat: 'Kalyan', notes: r('S R G m M P D N'),
    aroh: r('S R G m P D N S^'), avroh: r('S^ N D P M P D P G m R S'), pakad: r('P R G m P R S'), longPhrase: r('S R G m P D N S^ D P R G m R S'),
    vadi: 'R', samvadi: 'P', time: 'Night', mood: 'Romantic, bright', drone: 'P' },
  { slug: 'chandrakauns', name: 'Chandrakauns', devanagari: 'चंद्रकौंस', carnatic: '—', thaat: '—', notes: r('S g m d N'),
    aroh: r('S g m d N S^'), avroh: r('S^ N d m g S'), pakad: r('m d N d m g S'), longPhrase: r('N_ S g m d N S^ N d m g S'),
    vadi: 'm', samvadi: 'S', time: 'Late night', mood: 'Mysterious, intense', drone: 'm' },
  { slug: 'patdeep', name: 'Patdeep', devanagari: 'पटदीप', carnatic: 'Gourimanohari', thaat: 'Kafi', notes: r('S R g m P D N'),
    aroh: r('N_ S g m P N S^'), avroh: r('S^ N D P m g R S'), pakad: r('g m P N S^ N D P'), longPhrase: r('N_ S g m P N S^ N D P m g R S'),
    vadi: 'P', samvadi: 'S', time: 'Afternoon', mood: 'Tender, longing', drone: 'P' },
  { slug: 'pilu', name: 'Pilu', devanagari: 'पीलू', carnatic: '—', thaat: 'Kafi', notes: r('S R g G m P d D n N'),
    aroh: r('N_ S g m P N S^'), avroh: r('S^ n D P m g R S N_'), pakad: r('N_ S g N_ S P_ N_ S'), longPhrase: r('N_ S g m P N S^ n D P m g R S'),
    vadi: 'g', samvadi: 'N', time: 'Any time', mood: 'Light, romantic (thumri)', drone: 'P' },
  { system: 'carnatic', slug: 'kambhoji', name: 'Kambhoji', devanagari: 'काम्भोजी', carnatic: 'Kambhoji', thaat: 'Harikambhoji (28) janya', notes: r('S R G m P D N'),
    aroh: r('S R G m P D S^'), avroh: r('S^ N D P m G R S N_ P_ D_ S'), pakad: r('D_ S R G m G R S'), longPhrase: r('S R G m P D S^ N D P m G R S'),
    vadi: 'G', samvadi: 'D', time: 'Evening', mood: 'Majestic, devotional', drone: 'P' },
  { shared: true, slug: 'kirwani', name: 'Kirwani', devanagari: 'कीरवाणी', carnatic: 'Keeravani', thaat: 'Melakarta 21', notes: r('S R g m P d N'),
    aroh: r('S R g m P d N S^'), avroh: r('S^ N d P m g R S'), pakad: r('d N S^ N d P m g R S'), longPhrase: r('S R g m P d N S^ N d P m g R S'),
    vadi: 'P', samvadi: 'S', time: 'Night', mood: 'Pathos, longing', drone: 'P' },
  { system: 'carnatic', slug: 'simhendramadhyamam', name: 'Simhendramadhyamam', devanagari: 'सिंहेन्द्रमध्यमम्', carnatic: 'Simhendramadhyamam', thaat: 'Melakarta 57', notes: r('S R g M P d N'),
    aroh: r('S R g M P d N S^'), avroh: r('S^ N d P M g R S'), pakad: r('M P d N d P M g R S'), longPhrase: r('S R g M P d N S^ N d P M g R S'),
    vadi: 'P', samvadi: 'S', time: 'Evening', mood: 'Grand, pathos', drone: 'P' },
  { system: 'carnatic', slug: 'shanmukhapriya', name: 'Shanmukhapriya', devanagari: 'षण्मुखप्रिया', carnatic: 'Shanmukhapriya', thaat: 'Melakarta 56', notes: r('S R g M P d n'),
    aroh: r('S R g M P d n S^'), avroh: r('S^ n d P M g R S'), pakad: r('P M g R g M P d n d P'), longPhrase: r('S R g M P d n S^ n d P M g R S'),
    vadi: 'P', samvadi: 'S', time: 'Any time', mood: 'Bold, devotional', drone: 'P' },
  { system: 'carnatic', slug: 'arabhi', name: 'Arabhi', devanagari: 'आरभि', carnatic: 'Arabhi', thaat: 'Shankarabharanam (29) janya', notes: r('S R G m P D N'),
    aroh: r('S R m P D S^'), avroh: r('S^ N D P m G R S'), pakad: r('S R m P D P m G R S'), longPhrase: r('S R m P D S^ N D P m G R S'),
    vadi: 'P', samvadi: 'S', time: 'Morning', mood: 'Heroic, bright', drone: 'P' },
  { system: 'carnatic', slug: 'ritigowla', name: 'Ritigowla', devanagari: 'रीतिगौळ', carnatic: 'Reetigowla', thaat: 'Kharaharapriya (22) janya', notes: r('S R g m P D n'),
    aroh: r('S g R g m n D m n n S^'), avroh: r('S^ n D m g m P m g R S'), pakad: r('g R g m n D m g R S'), longPhrase: r('S g R g m n D m n S^ n D m g R S'),
    vadi: 'g', samvadi: 'n', time: 'Evening', mood: 'Tender, pleading', drone: 'P' },
  { system: 'carnatic', slug: 'sahana', name: 'Sahana', devanagari: 'सहाना', carnatic: 'Sahana', thaat: 'Harikambhoji (28) janya', notes: r('S R G m P D n'),
    aroh: r('S R G m P m D n S^'), avroh: r('S^ n D P m G m R G R S'), pakad: r('R G m P m G m R G R S'), longPhrase: r('S R G m P m D n S^ n D P m G m R S'),
    vadi: 'm', samvadi: 'S', time: 'Any time', mood: 'Compassionate, gentle', drone: 'P' },
  { system: 'carnatic', slug: 'anandabhairavi', name: 'Anandabhairavi', devanagari: 'आनन्दभैरवी', carnatic: 'Anandabhairavi', thaat: 'Natabhairavi (20) janya', notes: r('S R g m P D d n'),
    aroh: r('S g R g m P D P S^'), avroh: r('S^ n D P m g R S'), pakad: r('g R g m P m g R S'), longPhrase: r('S g R g m P D P S^ n D P m g R S'),
    vadi: 'g', samvadi: 'n', time: 'Morning', mood: 'Joyful, devotional', drone: 'P' },
  { system: 'carnatic', slug: 'begada', name: 'Begada', devanagari: 'बेगड', carnatic: 'Begada', thaat: 'Shankarabharanam (29) janya', notes: r('S R G m P D N n'),
    aroh: r('S G R G m P D P S^'), avroh: r('S^ n D P m G R S'), pakad: r('G m P D n D P m G R S'), longPhrase: r('S G R G m P D P S^ n D P m G R S'),
    vadi: 'G', samvadi: 'N', time: 'Evening', mood: 'Majestic, joyful', drone: 'P' },
  { system: 'carnatic', slug: 'bilahari', name: 'Bilahari', devanagari: 'बिलहरि', carnatic: 'Bilahari', thaat: 'Shankarabharanam (29) janya', notes: r('S R G m P D N n'),
    aroh: r('S R G P D S^'), avroh: r('S^ N D P m G R S'), pakad: r('P D S^ N D P m G R S'), longPhrase: r('S R G P D S^ N D P m G P R S'),
    vadi: 'P', samvadi: 'S', time: 'Morning', mood: 'Joyful, bright', drone: 'P' },
  { system: 'carnatic', slug: 'natakurinji', name: 'Natakurinji', devanagari: 'नाटकुरिंजि', carnatic: 'Natakurinji', thaat: 'Harikambhoji (28) janya', notes: r('S R G m P D n'),
    aroh: r('S R G m n D n P D n S^'), avroh: r('S^ n D m G m P G R S'), pakad: r('m G m n D m G R S'), longPhrase: r('S R G m n D n S^ n D m G m R S'),
    vadi: 'm', samvadi: 'S', time: 'Evening', mood: 'Devotional, gentle', drone: 'P' },
  { shared: true, slug: 'abhogi', name: 'Abhogi', devanagari: 'आभोगी', carnatic: 'Abhogi', thaat: 'Kharaharapriya (22) janya', notes: r('S R g m D'),
    aroh: r('S R g m D S^'), avroh: r('S^ D m g R S'), pakad: r('D_ S R g m g R S'), longPhrase: r('S R g m D S^ D m g R S D_ S'),
    vadi: 'm', samvadi: 'S', time: 'Night', mood: 'Romantic, devotional', drone: 'm' },
  { shared: true, slug: 'sindhu-bhairavi', name: 'Sindhu Bhairavi', devanagari: 'सिंधु भैरवी', carnatic: 'Sindhu Bhairavi', thaat: 'Natabhairavi (20) janya', notes: r('S r R g G m P d D n N'),
    aroh: r('S R g m P d n S^'), avroh: r('S^ n d P m g r S'), pakad: r('n_ S r g m g r S'), longPhrase: r('S R g m P d n S^ n d P m g r S'),
    vadi: 'm', samvadi: 'S', time: 'Any time (concert close)', mood: 'Compassionate, longing', drone: 'P' },
  { system: 'carnatic', slug: 'saveri', name: 'Saveri', devanagari: 'सावेरि', carnatic: 'Saveri', thaat: 'Mayamalavagowla (15) janya', notes: r('S r G m P d N'),
    aroh: r('S r m P d S^'), avroh: r('S^ N d P m G r S'), pakad: r('r m P d P m G r S'), longPhrase: r('S r m P d S^ N d P m G r S'),
    vadi: 'd', samvadi: 'r', time: 'Morning', mood: 'Devotional, pathos', drone: 'P' },
  { system: 'carnatic', slug: 'malayamarutham', name: 'Malayamarutham', devanagari: 'मलयमारुतम्', carnatic: 'Malayamarutham', thaat: 'Chakravakam (16) janya', notes: r('S r G P D n'),
    aroh: r('S r G P D n S^'), avroh: r('S^ n D P G r S'), pakad: r('P D n D P G r S'), longPhrase: r('S r G P D n S^ n D P G r S'),
    vadi: 'G', samvadi: 'D', time: 'Dawn', mood: 'Fresh, serene', drone: 'P' },
  { system: 'carnatic', slug: 'kalyani', name: 'Kalyani', devanagari: '', carnatic: 'Kalyani', otherName: 'Yaman', thaat: 'Melakarta 65', notes: r('S R G M P D N'), aroh: r('S R G M P D N S^'), avroh: r('S^ N D P M G R S'), pakad: r('S R G M P D N'), longPhrase: r('S R G M P D N S^ S^ N D P M G R S'), vadi: 'S', samvadi: 'P', time: 'Learn with your teacher', mood: 'Scale reference — teacher guides gamakas and phrases', drone: 'P', core: true },
  { system: 'carnatic', slug: 'shankarabharanam', name: 'Shankarabharanam', devanagari: '', carnatic: 'Shankarabharanam', otherName: 'Bilawal', thaat: 'Melakarta 29', notes: r('S R G m P D N'), aroh: r('S R G m P D N S^'), avroh: r('S^ N D P m G R S'), pakad: r('S R G m P D N'), longPhrase: r('S R G m P D N S^ S^ N D P m G R S'), vadi: 'S', samvadi: 'P', time: 'Learn with your teacher', mood: 'Scale reference — teacher guides gamakas and phrases', drone: 'P', core: true },
  { system: 'carnatic', slug: 'kharaharapriya', name: 'Kharaharapriya', devanagari: '', carnatic: 'Kharaharapriya', otherName: 'Kafi', thaat: 'Melakarta 22', notes: r('S R g m P D n'), aroh: r('S R g m P D n S^'), avroh: r('S^ n D P m g R S'), pakad: r('S R g m P D n'), longPhrase: r('S R g m P D n S^ S^ n D P m g R S'), vadi: 'S', samvadi: 'P', time: 'Learn with your teacher', mood: 'Scale reference — teacher guides gamakas and phrases', drone: 'P', core: false },
  { system: 'carnatic', slug: 'mayamalavagowla', name: 'Mayamalavagowla', devanagari: '', carnatic: 'Mayamalavagowla', otherName: 'Bhairav', thaat: 'Melakarta 15', notes: r('S r G m P d N'), aroh: r('S r G m P d N S^'), avroh: r('S^ N d P m G r S'), pakad: r('S r G m P d N'), longPhrase: r('S r G m P d N S^ S^ N d P m G r S'), vadi: 'S', samvadi: 'P', time: 'Learn with your teacher', mood: 'Scale reference — teacher guides gamakas and phrases', drone: 'P', core: true },
  { system: 'carnatic', slug: 'harikambhoji', name: 'Harikambhoji', devanagari: '', carnatic: 'Harikambhoji', otherName: 'Khamaj (related scale)', thaat: 'Melakarta 28', notes: r('S R G m P D n'), aroh: r('S R G m P D n S^'), avroh: r('S^ n D P m G R S'), pakad: r('S R G m P D n'), longPhrase: r('S R G m P D n S^ S^ n D P m G R S'), vadi: 'S', samvadi: 'P', time: 'Learn with your teacher', mood: 'Scale reference — teacher guides gamakas and phrases', drone: 'P', core: false },
  { system: 'carnatic', slug: 'hanumatodi', name: 'Hanumatodi', devanagari: '', carnatic: 'Hanumatodi', otherName: 'Bhairavi (same notes; different treatment)', thaat: 'Melakarta 8', notes: r('S r g m P d n'), aroh: r('S r g m P d n S^'), avroh: r('S^ n d P m g r S'), pakad: r('S r g m P d n'), longPhrase: r('S r g m P d n S^ S^ n d P m g r S'), vadi: 'S', samvadi: 'P', time: 'Learn with your teacher', mood: 'Scale reference — teacher guides gamakas and phrases', drone: 'P', core: false },
  { system: 'carnatic', slug: 'natabhairavi', name: 'Natabhairavi', devanagari: '', carnatic: 'Natabhairavi', otherName: 'Asavari (related scale)', thaat: 'Melakarta 20', notes: r('S R g m P d n'), aroh: r('S R g m P d n S^'), avroh: r('S^ n d P m g R S'), pakad: r('S R g m P d n'), longPhrase: r('S R g m P d n S^ S^ n d P m g R S'), vadi: 'S', samvadi: 'P', time: 'Learn with your teacher', mood: 'Scale reference — teacher guides gamakas and phrases', drone: 'P', core: false },
  { system: 'carnatic', slug: 'hindolam', name: 'Hindolam', devanagari: '', carnatic: 'Hindolam', otherName: 'Malkauns', thaat: 'Natabhairavi (20) janya', notes: r('S g m d n'), aroh: r('S g m d n S^'), avroh: r('S^ n d m g S'), pakad: r('S g m d n'), longPhrase: r('S g m d n S^ S^ n d m g S'), vadi: 'S', samvadi: 'P', time: 'Learn with your teacher', mood: 'Scale reference — teacher guides gamakas and phrases', drone: 'm', core: true },
  { system: 'carnatic', slug: 'mohanam', name: 'Mohanam', devanagari: '', carnatic: 'Mohanam', otherName: 'Bhupali', thaat: 'Harikambhoji (28) janya', notes: r('S R G P D'), aroh: r('S R G P D S^'), avroh: r('S^ D P G R S'), pakad: r('S R G P D'), longPhrase: r('S R G P D S^ S^ D P G R S'), vadi: 'S', samvadi: 'P', time: 'Learn with your teacher', mood: 'Scale reference — teacher guides gamakas and phrases', drone: 'P', core: true },
  { system: 'carnatic', slug: 'shuddha-saveri', name: 'Shuddha Saveri', devanagari: '', carnatic: 'Shuddha Saveri', otherName: 'Durga', thaat: 'Shankarabharanam (29) janya', notes: r('S R m P D'), aroh: r('S R m P D S^'), avroh: r('S^ D P m R S'), pakad: r('S R m P D'), longPhrase: r('S R m P D S^ S^ D P m R S'), vadi: 'S', samvadi: 'P', time: 'Learn with your teacher', mood: 'Scale reference — teacher guides gamakas and phrases', drone: 'P', core: false },
  { system: 'carnatic', slug: 'revati', name: 'Revati', devanagari: '', carnatic: 'Revati', otherName: 'Bairagi', thaat: 'Ratnangi (2) janya', notes: r('S r m P n'), aroh: r('S r m P n S^'), avroh: r('S^ n P m r S'), pakad: r('S r m P n'), longPhrase: r('S r m P n S^ S^ n P m r S'), vadi: 'S', samvadi: 'P', time: 'Learn with your teacher', mood: 'Scale reference — teacher guides gamakas and phrases', drone: 'P', core: false },
  { system: 'carnatic', slug: 'madhyamavati', name: 'Madhyamavati', devanagari: '', carnatic: 'Madhyamavati', otherName: 'Brindavani Sarang (related; not identical)', thaat: 'Kharaharapriya (22) janya', notes: r('S R m P n'), aroh: r('S R m P n S^'), avroh: r('S^ n P m R S'), pakad: r('S R m P n'), longPhrase: r('S R m P n S^ S^ n P m R S'), vadi: 'S', samvadi: 'P', time: 'Learn with your teacher', mood: 'Scale reference — teacher guides gamakas and phrases', drone: 'P', core: false },
];

export function raagsForSystem(system: 'hindustani' | 'carnatic') {
  return RAAGS.filter(r => r.shared || (r.system ?? 'hindustani') === system)
    .sort((a, b) => raagDisplayName(a, system).localeCompare(raagDisplayName(b, system), 'en', { sensitivity: 'base' }));
}

export const CORE_RAAGS = RAAGS.filter((r) => r.core);

export function getRaag(slug: string | undefined | null): Raag | undefined {
  if (!slug) return undefined;
  const s = slug.toLowerCase();
  return RAAGS.find(r => r.slug === s || r.name.toLowerCase() === s) ?? RAAGS.find(r => r.carnatic.toLowerCase().startsWith(s));
}

export function raagDisplayName(raag: Raag, system: 'hindustani' | 'carnatic') {
  return system === 'carnatic' ? raag.carnatic.split(' (')[0].split(' / ')[0] : raag.name;
}

/** Note set in pitch-class form */
export function raagPitchClasses(raag: Raag): Set<number> {
  const map: Record<string, number> = { S: 0, r: 1, R: 2, g: 3, G: 4, m: 5, M: 6, P: 7, d: 8, D: 9, n: 10, N: 11 };
  return new Set(raag.notes.map((n) => map[n]));
}
