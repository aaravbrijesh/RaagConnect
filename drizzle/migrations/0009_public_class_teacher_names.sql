CREATE OR REPLACE FUNCTION public.get_public_teacher_names(_teacher_ids uuid[])
RETURNS TABLE (user_id uuid, full_name text)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT p.user_id, p.full_name
  FROM public.profiles AS p
  WHERE p.user_id = ANY(_teacher_ids)
    AND NULLIF(BTRIM(p.full_name), '') IS NOT NULL
    AND EXISTS (
      SELECT 1
      FROM public.classes AS c
      WHERE c.user_id = p.user_id
    );
$$;

REVOKE ALL ON FUNCTION public.get_public_teacher_names(uuid[]) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_public_teacher_names(uuid[]) TO anon, authenticated, service_role;

COMMENT ON FUNCTION public.get_public_teacher_names(uuid[]) IS 'Returns only non-empty display names for users who own class listings; never exposes email, plan, or other private profile fields.';