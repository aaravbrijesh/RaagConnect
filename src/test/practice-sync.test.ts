import {beforeEach,describe,it,expect,vi} from 'vitest';
const {upsert}=vi.hoisted(()=>({upsert:vi.fn()}));
vi.mock('@/integrations/supabase/client',()=>({supabase:{from:()=>({upsert})}}));
import {saveAttempt,flushAttempts,attemptQueueKey} from '@/lib/practice/save';
const attempt={raag:'yaman',system:'hindustani',exercise:'sargam',level:'beginner',sa:'C'};
beforeEach(()=>{localStorage.clear();upsert.mockReset();Object.defineProperty(navigator,'onLine',{value:true,configurable:true});});
describe('account-safe offline outbox',()=>{
 it('keeps attempts offline without sending a request',async()=>{Object.defineProperty(navigator,'onLine',{value:false,configurable:true});expect(await saveAttempt('student-a',attempt)).toBe(false);expect(upsert).not.toHaveBeenCalled();expect(JSON.parse(localStorage.getItem(attemptQueueKey('student-a'))!)).toHaveLength(1);});
 it('never assigns another account’s queued attempt to the next user',async()=>{Object.defineProperty(navigator,'onLine',{value:false,configurable:true});await saveAttempt('student-a',attempt);Object.defineProperty(navigator,'onLine',{value:true,configurable:true});upsert.mockResolvedValue({error:null});await saveAttempt('student-b',attempt);expect(upsert.mock.calls[0][0].every((r:{user_id:string})=>r.user_id==='student-b')).toBe(true);expect(localStorage.getItem(attemptQueueKey('student-a'))).not.toBeNull();});
 it('retries using the same id so a lost response cannot duplicate progress',async()=>{upsert.mockResolvedValueOnce({error:{message:'lost response'}}).mockResolvedValueOnce({error:null});await saveAttempt('student-a',attempt);const first=upsert.mock.calls[0][0][0].id;await flushAttempts('student-a');expect(upsert.mock.calls[1][0][0].id).toBe(first);expect(upsert.mock.calls[1][1]).toEqual({onConflict:'id',ignoreDuplicates:true});expect(localStorage.getItem(attemptQueueKey('student-a'))).toBeNull();});
});
