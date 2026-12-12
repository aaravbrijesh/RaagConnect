export interface ProgressAttempt { created_at: string; raag: string; pitch_accuracy: number | null; exercise?: string; }
const day = (d: Date) => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
export function summarizeProgress(attempts: ProgressAttempt[], now = new Date()) {
  const days = new Set(attempts.map(a => day(new Date(a.created_at))));
  const cursor = new Date(now); cursor.setHours(12,0,0,0);
  if (!days.has(day(cursor))) cursor.setDate(cursor.getDate()-1);
  let streak = 0;
  while (days.has(day(cursor))) { streak++; cursor.setDate(cursor.getDate()-1); }
  const grouped = new Map<string, number[]>();
  for (const a of attempts) if (a.pitch_accuracy !== null) { const key = day(new Date(a.created_at)); grouped.set(key, [...(grouped.get(key) ?? []), Number(a.pitch_accuracy)]); }
  return { streak, raags: new Set(attempts.map(a => a.raag)).size, sessions: attempts.length, trend: [...grouped.entries()].sort(([a],[b])=>a.localeCompare(b)).map(([date, values])=>({date, accuracy: Math.round(values.reduce((a,b)=>a+b,0)/values.length)})) };
}
export function verificationLabel(value: string) { return value === 'verified' ? 'Verified' : value === 'likely' ? 'Likely — needs expert verification' : 'Sample — needs expert verification'; }
export function assignmentPath(a: { exercise: string; bandish_id?: string | null; reference_id?: string | null; raag: string; id: string }) {
  const base = a.exercise === 'bandish' ? (a.bandish_id ? `/practice/bandish/${a.bandish_id}` : '/bandishes') : a.exercise === 'imitate' ? `/practice/imitate${a.reference_id ? `/${a.reference_id}` : ''}` : `/practice/${a.exercise}`;
  return `${base}?${new URLSearchParams({raag:a.raag, assignment:a.id})}`;
}
