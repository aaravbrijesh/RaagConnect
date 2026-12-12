ALTER POLICY "Signed-in read circles" ON public.circle_posts TO authenticated USING (
  user_id = (SELECT auth.uid())
  OR (SELECT EXISTS (
    SELECT 1 FROM public.community_preferences
    WHERE user_id = (SELECT auth.uid()) AND over_13 = true
  ))
);
COMMENT ON POLICY "Signed-in read circles" ON public.circle_posts IS 'Authors retain access to their own reflections; reading other reflections requires explicit 13+ community participation.';