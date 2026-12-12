import {useState} from 'react';
import {useQuery} from '@tanstack/react-query';
import {useJoinedClasses} from '@/hooks/useMyClasses';
import {supabase} from '@/integrations/supabase/client';
import {isUuid} from '@/lib/slug';
export function usePracticeClass(userId:string|undefined,assignmentId:string|null){const q=useJoinedClasses(userId);const [selected,setSelected]=useState('');const assignment=useQuery({queryKey:['practice-assignment',assignmentId],enabled:!!userId&&isUuid(assignmentId),queryFn:async()=>{const {data,error}=await supabase.from('class_assignments').select('class_id').eq('id',assignmentId!).maybeSingle();if(error)throw error;return data;}});const classes=q.data??[];const classId=assignment.data?.class_id??(classes.some(c=>c.id===selected)?selected:classes[0]?.id??'');return {classes,classId,setClassId:setSelected,locked:!!assignment.data, error:q.error||assignment.error};}
