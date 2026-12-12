import { supabase } from '@/integrations/supabase/client';
import type { Json } from '@/integrations/supabase/types';

export interface AttemptRow {
  raag: string; system: string; exercise: string; level: string; sa: string;
  score?: number | null; stars?: number | null; pitch_accuracy?: number | null; notes_correct?: number | null; notes_total?: number | null;
  tip?: string | null; details?: Json; assignment_id?: string | null;
}
const QUEUE = 'raag_attempt_queue';

/** Saves an attempt; when offline, holds it on the device and sends it on the next save. */
export async function saveAttempt(userId: string | undefined, row: AttemptRow) {
  if (!userId) return false;
  const queued: AttemptRow[] = JSON.parse(localStorage.getItem(QUEUE) || '[]');
  const all = [...queued, row].map((r) => ({ ...r, user_id: userId }));
  const { error } = await supabase.from('practice_attempts').insert(all);
  if (error) { localStorage.setItem(QUEUE, JSON.stringify([...queued, row].slice(-50))); return false; }
  localStorage.removeItem(QUEUE);
  return true;
}

export async function uploadPracticeAudio(userId: string, blob: Blob): Promise<string | null> {
  const ext = blob.type.includes('mp4') ? 'm4a' : 'webm';
  const path = `${userId}/${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage.from('practice-recordings').upload(path, blob, { contentType: blob.type || 'audio/webm' });
  return error ? null : path;
}

export async function audioUrl(path: string | null) {
  if (!path) return null;
  const { data } = await supabase.storage.from('practice-recordings').createSignedUrl(path, 3600);
  return data?.signedUrl ?? null;
}
