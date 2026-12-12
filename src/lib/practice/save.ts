import { supabase } from '@/integrations/supabase/client';
import type { Json } from '@/integrations/supabase/types';
export interface AttemptRow {
 id?: string; raag: string; system: string; exercise: string; level: string; sa: string;
 score?: number | null; stars?: number | null; pitch_accuracy?: number | null; notes_correct?: number | null; notes_total?: number | null;
 tip?: string | null; details?: Json; assignment_id?: string | null; created_at?: string;
}
export const attemptQueueKey=(userId:string)=>`raag_attempt_queue:${userId}`;
const syncing=new Map<string,Promise<boolean>>();
function pending(userId:string):AttemptRow[]{try{return JSON.parse(localStorage.getItem(attemptQueueKey(userId))||'[]');}catch{return [];}}
/** Temporary, account-scoped offline outbox. Cloud remains the permanent source of truth. */
export async function flushAttempts(userId:string):Promise<boolean>{
 if(syncing.has(userId)){await syncing.get(userId);if(!pending(userId).length)return true;}
 const work=(async()=>{const rows=pending(userId);if(!rows.length)return true;if(!navigator.onLine)return false;
 try {const {error}=await supabase.from('practice_attempts').upsert(rows.map(r=>({...r,user_id:userId})),{onConflict:'id',ignoreDuplicates:true});if(error)return false;
 const sent=new Set(rows.map(r=>r.id));const remaining=pending(userId).filter(r=>!sent.has(r.id));if(remaining.length)localStorage.setItem(attemptQueueKey(userId),JSON.stringify(remaining));else localStorage.removeItem(attemptQueueKey(userId));window.dispatchEvent(new Event('practice-saved'));return true;}catch{return false;}
 })();syncing.set(userId,work);try{return await work;}finally{syncing.delete(userId);}
}
export async function saveAttempt(userId:string|undefined,row:AttemptRow){if(!userId)return false;try{localStorage.setItem(attemptQueueKey(userId),JSON.stringify([...pending(userId),{...row,id:row.id??crypto.randomUUID(),created_at:row.created_at??new Date().toISOString()}]));}catch{return false;}return flushAttempts(userId);}
export async function uploadPracticeAudio(userId:string,blob:Blob):Promise<string|null>{const ext=blob.type.includes('mp4')?'m4a':'webm';const path=`${userId}/${crypto.randomUUID()}.${ext}`;const {error}=await supabase.storage.from('practice-recordings').upload(path,blob,{contentType:blob.type||'audio/webm'});return error?null:path;}
export async function audioUrl(path:string|null){if(!path)return null;const {data}=await supabase.storage.from('practice-recordings').createSignedUrl(path,3600);return data?.signedUrl??null;}
