CREATE TABLE public.practice_preferences (user_id uuid PRIMARY KEY REFERENCES public.profiles(id) ON DELETE CASCADE, settings jsonb NOT NULL DEFAULT '{}'::jsonb CHECK (jsonb_typeof(settings) = 'object'));
GRANT SELECT, INSERT, UPDATE, DELETE ON public.practice_preferences TO authenticated;
GRANT ALL ON public.practice_preferences TO service_role;
ALTER TABLE public.practice_preferences ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Learners manage own practice preferences" ON public.practice_preferences FOR ALL TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);