import {describe,it,expect} from 'vitest';
import {summarizeProgress,assignmentPath,verificationLabel} from '@/lib/practice/progress';
import {canRegisterOffline} from '@/lib/offline';
import {compareContours,analyseAlaap} from '@/lib/practice/analysis';
import {getRaag} from '@/lib/music/raags';
const row=(date:string,accuracy:number|null=80)=>({created_at:date,raag:'yaman',pitch_accuracy:accuracy});
describe('progress',()=>{
 it('counts consecutive practice days, not attempts',()=>{const s=summarizeProgress([row('2026-12-12T12:00:00'),row('2026-12-12T13:00:00'),row('2026-12-11T12:00:00')],new Date('2026-12-12T14:00:00'));expect(s.streak).toBe(2);expect(s.sessions).toBe(3);});
 it('keeps yesterday’s streak until today is over',()=>expect(summarizeProgress([row('2026-12-11T12:00:00')],new Date('2026-12-12T14:00:00')).streak).toBe(1));
 it('does not invent accuracy for advanced practice',()=>expect(summarizeProgress([row('2026-12-12T12:00:00',null)]).trend).toEqual([]));
 it('averages pitch accuracy per day',()=>expect(summarizeProgress([row('2026-12-12T12:00:00',70),row('2026-12-12T13:00:00',90)]).trend[0].accuracy).toBe(80));
});
describe('honest lookup and homework',()=>{
 it('never labels sample entries verified',()=>expect(verificationLabel('sample')).toBe('Sample — needs expert verification'));
 it('links bandish homework to the actual practice page',()=>expect(assignmentPath({id:'a',raag:'yaman',exercise:'bandish',bandish_id:'b'})).toBe('/practice/bandish/b?raag=yaman&assignment=a'));
 it('links teacher imitation homework to the reference',()=>expect(assignmentPath({id:'a',raag:'yaman',exercise:'imitate',reference_id:'r'})).toBe('/practice/imitate/r?raag=yaman&assignment=a'));
});
describe('offline safety',()=>{
 it('allows published custom domains',()=>expect(canRegisterOffline('raagconnect.com',true,false,'')).toBe(true));
 it('does not mistake another domain’s preview label for Lovable preview',()=>expect(canRegisterOffline('preview-v2--shop.example.com',true,false,'')).toBe(true));
 it('never registers in any Lovable preview',()=>{for(const h of ['id-preview--abc.lovable.app','preview-v2--abc.lovable.app','project--abc-dev.lovable.app','foo.lovableproject-dev.com'])expect(canRegisterOffline(h,true,false,'')).toBe(false);});
 it('refuses development, iframes and the kill switch',()=>{expect(canRegisterOffline('raagconnect.com',false,false,'')).toBe(false);expect(canRegisterOffline('raagconnect.com',true,true,'')).toBe(false);expect(canRegisterOffline('raagconnect.com',true,false,'?sw=off')).toBe(false);});
});
describe('advanced objective comparison',()=>{
 it('compares long takes with bounded memory and retains original frame indices',()=>{const a=Array.from({length:6000},(_,i)=>({t:i/20,c:400}));const b=a.map(f=>({...f,c:460}));const result=compareContours(a,b);expect(result.path.length).toBeLessThan(2000);expect(result.path.at(-1)).toEqual([5999,5999]);expect(result.divergences.length).toBe(1);expect(result.divergences[0].avgCents).toBe(60);});
 it('reports two out-of-raag touches in a three-minute Yaman alaap without a score',()=>{const frames=Array.from({length:3600},(_,i)=>({t:i/20,c:i>=1200&&i<1220||i>=2400&&i<2420?300:400}));const r=analyseAlaap(frames,getRaag('yaman')!);expect(r.outOfRaag.length).toBe(2);expect(r.durationSec).toBeGreaterThan(179);expect(r).not.toHaveProperty('score');});
});
