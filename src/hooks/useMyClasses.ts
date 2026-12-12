import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

/** Classes the signed-in user has joined as a student. */
export function useJoinedClasses(userId: string | undefined) {
  return useQuery({
    queryKey: ['joined-classes', userId],
    enabled: !!userId,
    queryFn: async () => {
      const { data, error } = await supabase.from('class_members').select('class_id, classes(id, title, slug, user_id)').eq('user_id', userId!);
      if (error) throw error;
      return (data ?? []).map((m) => m.classes).filter(Boolean) as { id: string; title: string; slug: string | null; user_id: string }[];
    },
  });
}

export function useMyAssignments(userId: string | undefined) {
  return useQuery({
    queryKey: ['my-assignments', userId],
    enabled: !!userId,
    queryFn: async () => {
      const { data: m, error: memberError } = await supabase.from('class_members').select('class_id').eq('user_id', userId!);
      if (memberError) throw memberError;
      const ids = (m ?? []).map((x) => x.class_id);
      if (!ids.length) return [];
      const { data, error } = await supabase.from('class_assignments').select('*, classes(title)').in('class_id', ids).order('due_date', { ascending: true, nullsFirst: false });
      if (error) throw error;
      return data ?? [];
    },
  });
}
