
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS plan text NOT NULL DEFAULT 'free';

CREATE TABLE public.class_members (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  class_id uuid NOT NULL REFERENCES public.classes(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name text,
  invite_code text,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (class_id, user_id)
);
CREATE INDEX ON public.class_members (user_id, class_id);

CREATE TABLE public.class_invites (
  class_id uuid PRIMARY KEY REFERENCES public.classes(id) ON DELETE CASCADE,
  code text NOT NULL UNIQUE DEFAULT upper(substr(md5(gen_random_uuid()::text),1,6)),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE public.parent_links (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  parent_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  student_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  code text,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (parent_id, student_id)
);
CREATE INDEX ON public.parent_links (student_id);
CREATE TABLE public.parent_codes (
  student_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  code text NOT NULL UNIQUE DEFAULT upper(substr(md5(gen_random_uuid()::text),1,8)),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE OR REPLACE FUNCTION private.is_class_teacher(_class_id uuid) RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.classes WHERE id = _class_id AND user_id = auth.uid())
$$;
CREATE OR REPLACE FUNCTION private.teacher_class_ids() RETURNS SETOF uuid
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT id FROM public.classes WHERE user_id = auth.uid()
$$;
CREATE OR REPLACE FUNCTION private.member_class_ids() RETURNS SETOF uuid
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT class_id FROM public.class_members WHERE user_id = auth.uid()
$$;
CREATE OR REPLACE FUNCTION private.teacher_student_ids() RETURNS SETOF uuid
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT m.user_id FROM public.class_members m JOIN public.classes c ON c.id = m.class_id WHERE c.user_id = auth.uid()
$$;
CREATE OR REPLACE FUNCTION private.invite_code_matches(_class_id uuid, _code text) RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.class_invites WHERE class_id = _class_id AND code = upper(trim(_code)))
$$;
CREATE OR REPLACE FUNCTION private.parent_child_ids() RETURNS SETOF uuid
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT student_id FROM public.parent_links WHERE parent_id = auth.uid()
$$;
CREATE OR REPLACE FUNCTION private.parent_code_matches(_student uuid, _code text) RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.parent_codes WHERE student_id = _student AND code = upper(trim(_code)))
$$;

ALTER TABLE public.class_members ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Members see own; teachers see their class" ON public.class_members FOR SELECT TO authenticated
  USING (user_id = (select auth.uid()) OR class_id IN (select private.teacher_class_ids()));
CREATE POLICY "Join with a valid code" ON public.class_members FOR INSERT TO authenticated
  WITH CHECK (user_id = (select auth.uid()) AND private.invite_code_matches(class_id, invite_code));
CREATE POLICY "Leave or teacher removes" ON public.class_members FOR DELETE TO authenticated
  USING (user_id = (select auth.uid()) OR class_id IN (select private.teacher_class_ids()));

ALTER TABLE public.class_invites ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Teacher reads invite" ON public.class_invites FOR SELECT TO authenticated USING (class_id IN (select private.teacher_class_ids()));
CREATE POLICY "Teacher creates invite" ON public.class_invites FOR INSERT TO authenticated WITH CHECK (class_id IN (select private.teacher_class_ids()));
CREATE POLICY "Teacher resets invite" ON public.class_invites FOR UPDATE TO authenticated USING (class_id IN (select private.teacher_class_ids()));

ALTER TABLE public.parent_links ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Parent or student sees link" ON public.parent_links FOR SELECT TO authenticated USING (parent_id = (select auth.uid()) OR student_id = (select auth.uid()));
CREATE POLICY "Parent links with code" ON public.parent_links FOR INSERT TO authenticated WITH CHECK (parent_id = (select auth.uid()) AND private.parent_code_matches(student_id, code));
CREATE POLICY "Either removes link" ON public.parent_links FOR DELETE TO authenticated USING (parent_id = (select auth.uid()) OR student_id = (select auth.uid()));
ALTER TABLE public.parent_codes ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Student reads own code" ON public.parent_codes FOR SELECT TO authenticated USING (student_id = (select auth.uid()));
CREATE POLICY "Student creates own code" ON public.parent_codes FOR INSERT TO authenticated WITH CHECK (student_id = (select auth.uid()));

CREATE TABLE public.practice_attempts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  raag text NOT NULL,
  system text NOT NULL DEFAULT 'hindustani',
  exercise text NOT NULL,
  level text NOT NULL DEFAULT 'beginner',
  sa text NOT NULL DEFAULT 'C',
  score integer,
  stars integer,
  pitch_accuracy numeric,
  notes_correct integer,
  notes_total integer,
  tip text,
  details jsonb NOT NULL DEFAULT '{}'::jsonb,
  assignment_id uuid,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX ON public.practice_attempts (user_id, created_at DESC);
ALTER TABLE public.practice_attempts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Own, teacher, parent read attempts" ON public.practice_attempts FOR SELECT TO authenticated
  USING (user_id = (select auth.uid()) OR user_id IN (select private.teacher_student_ids()) OR user_id IN (select private.parent_child_ids()));
CREATE POLICY "Own insert attempts" ON public.practice_attempts FOR INSERT TO authenticated WITH CHECK (user_id = (select auth.uid()));
CREATE POLICY "Own delete attempts" ON public.practice_attempts FOR DELETE TO authenticated USING (user_id = (select auth.uid()));

CREATE TABLE public.class_assignments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  class_id uuid NOT NULL REFERENCES public.classes(id) ON DELETE CASCADE,
  teacher_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL,
  raag text NOT NULL,
  exercise text NOT NULL,
  bandish_id uuid,
  reference_id uuid,
  instructions text,
  due_date date,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX ON public.class_assignments (class_id, due_date);
ALTER TABLE public.class_assignments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Class sees assignments" ON public.class_assignments FOR SELECT TO authenticated
  USING (class_id IN (select private.teacher_class_ids()) OR class_id IN (select private.member_class_ids()));
CREATE POLICY "Teacher adds assignments" ON public.class_assignments FOR INSERT TO authenticated
  WITH CHECK (teacher_id = (select auth.uid()) AND class_id IN (select private.teacher_class_ids()));
CREATE POLICY "Teacher edits assignments" ON public.class_assignments FOR UPDATE TO authenticated USING (class_id IN (select private.teacher_class_ids()));
CREATE POLICY "Teacher deletes assignments" ON public.class_assignments FOR DELETE TO authenticated USING (class_id IN (select private.teacher_class_ids()));

CREATE TABLE public.practice_recordings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  raag text NOT NULL,
  exercise text NOT NULL,
  sa text NOT NULL DEFAULT 'C',
  duration_sec numeric NOT NULL DEFAULT 0,
  contour jsonb NOT NULL DEFAULT '[]'::jsonb,
  summary jsonb NOT NULL DEFAULT '{}'::jsonb,
  audio_path text,
  shared_with_teacher boolean NOT NULL DEFAULT false,
  class_id uuid REFERENCES public.classes(id) ON DELETE SET NULL,
  assignment_id uuid REFERENCES public.class_assignments(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX ON public.practice_recordings (user_id, created_at DESC);
CREATE INDEX ON public.practice_recordings (class_id);
ALTER TABLE public.practice_recordings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Own or shared-with-teacher recordings" ON public.practice_recordings FOR SELECT TO authenticated
  USING (user_id = (select auth.uid()) OR (shared_with_teacher AND class_id IN (select private.teacher_class_ids())));
CREATE POLICY "Own insert recordings" ON public.practice_recordings FOR INSERT TO authenticated
  WITH CHECK (user_id = (select auth.uid()) AND (class_id IS NULL OR class_id IN (select private.member_class_ids())));
CREATE POLICY "Own update recordings" ON public.practice_recordings FOR UPDATE TO authenticated USING (user_id = (select auth.uid()));
CREATE POLICY "Own delete recordings" ON public.practice_recordings FOR DELETE TO authenticated USING (user_id = (select auth.uid()));

CREATE OR REPLACE FUNCTION private.visible_recording_ids() RETURNS SETOF uuid
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT r.id FROM public.practice_recordings r
  WHERE r.user_id = auth.uid()
     OR (r.shared_with_teacher AND r.class_id IN (SELECT id FROM public.classes WHERE user_id = auth.uid()))
$$;

CREATE TABLE public.recording_comments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  recording_id uuid NOT NULL REFERENCES public.practice_recordings(id) ON DELETE CASCADE,
  author_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  at_seconds numeric NOT NULL DEFAULT 0,
  body text NOT NULL CHECK (char_length(body) BETWEEN 1 AND 1000),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX ON public.recording_comments (recording_id, at_seconds);
CREATE INDEX ON public.recording_comments (author_id);
ALTER TABLE public.recording_comments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "See comments on visible recordings" ON public.recording_comments FOR SELECT TO authenticated USING (recording_id IN (select private.visible_recording_ids()));
CREATE POLICY "Comment on visible recordings" ON public.recording_comments FOR INSERT TO authenticated
  WITH CHECK (author_id = (select auth.uid()) AND recording_id IN (select private.visible_recording_ids()));
CREATE POLICY "Delete own comments" ON public.recording_comments FOR DELETE TO authenticated USING (author_id = (select auth.uid()));

CREATE TABLE public.teacher_references (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  teacher_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  class_id uuid NOT NULL REFERENCES public.classes(id) ON DELETE CASCADE,
  title text NOT NULL,
  raag text NOT NULL,
  sa text NOT NULL DEFAULT 'C',
  duration_sec numeric NOT NULL DEFAULT 0,
  contour jsonb NOT NULL DEFAULT '[]'::jsonb,
  audio_path text,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX ON public.teacher_references (class_id);
ALTER TABLE public.teacher_references ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Class sees references" ON public.teacher_references FOR SELECT TO authenticated
  USING (class_id IN (select private.teacher_class_ids()) OR class_id IN (select private.member_class_ids()));
CREATE POLICY "Teacher adds references" ON public.teacher_references FOR INSERT TO authenticated
  WITH CHECK (teacher_id = (select auth.uid()) AND class_id IN (select private.teacher_class_ids()));
CREATE POLICY "Teacher deletes references" ON public.teacher_references FOR DELETE TO authenticated USING (teacher_id = (select auth.uid()));

CREATE OR REPLACE FUNCTION private.is_curator() RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = auth.uid() AND role IN ('admin','teacher'))
$$;

CREATE TABLE public.bandishes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  title text NOT NULL,
  raag text NOT NULL,
  taal text NOT NULL,
  laya text NOT NULL DEFAULT 'drut',
  khayal_type text NOT NULL DEFAULT 'chota',
  tempo_bpm integer NOT NULL DEFAULT 160,
  sthayi_devanagari text,
  sthayi_translit text,
  antara_devanagari text,
  antara_translit text,
  mukhda_beat integer NOT NULL DEFAULT 1,
  notes text,
  is_sample boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX ON public.bandishes (created_by);
ALTER TABLE public.bandishes ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone reads bandishes" ON public.bandishes FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Curators add bandishes" ON public.bandishes FOR INSERT TO authenticated WITH CHECK (created_by = (select auth.uid()) AND (select private.is_curator()));
CREATE POLICY "Owner or admin edits bandishes" ON public.bandishes FOR UPDATE TO authenticated USING (created_by = (select auth.uid()) OR (select private.is_admin((select auth.uid()))));
CREATE POLICY "Owner or admin deletes bandishes" ON public.bandishes FOR DELETE TO authenticated USING (created_by = (select auth.uid()) OR (select private.is_admin((select auth.uid()))));

CREATE TABLE public.songs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  film text,
  language text NOT NULL DEFAULT 'Hindi',
  singer text,
  composer text,
  raag text NOT NULL,
  system text NOT NULL DEFAULT 'hindustani',
  why_fits text,
  youtube_query text,
  spotify_url text,
  verification text NOT NULL DEFAULT 'sample',
  added_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX ON public.songs (raag);
ALTER TABLE public.songs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone reads songs" ON public.songs FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Curators add songs" ON public.songs FOR INSERT TO authenticated WITH CHECK ((select private.is_curator()));
CREATE POLICY "Curators edit songs" ON public.songs FOR UPDATE TO authenticated USING ((select private.is_curator()));
CREATE POLICY "Admins delete songs" ON public.songs FOR DELETE TO authenticated USING ((select private.is_admin((select auth.uid()))));

CREATE TABLE public.song_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL CHECK (char_length(title) BETWEEN 1 AND 200),
  artist text,
  requested_by uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  vote_count integer NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'open',
  song_id uuid REFERENCES public.songs(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX ON public.song_requests (requested_by);
ALTER TABLE public.song_requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone sees requests" ON public.song_requests FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Users request songs" ON public.song_requests FOR INSERT TO authenticated WITH CHECK (requested_by = (select auth.uid()) AND status = 'open' AND vote_count = 0 AND song_id IS NULL);
CREATE POLICY "Curators resolve requests" ON public.song_requests FOR UPDATE TO authenticated USING ((select private.is_curator()));

CREATE TABLE public.song_request_votes (
  request_id uuid NOT NULL REFERENCES public.song_requests(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (request_id, user_id)
);
CREATE INDEX ON public.song_request_votes (user_id);
ALTER TABLE public.song_request_votes ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Own votes" ON public.song_request_votes FOR SELECT TO authenticated USING (user_id = (select auth.uid()));
CREATE POLICY "Vote" ON public.song_request_votes FOR INSERT TO authenticated WITH CHECK (user_id = (select auth.uid()));
CREATE POLICY "Unvote" ON public.song_request_votes FOR DELETE TO authenticated USING (user_id = (select auth.uid()));

CREATE OR REPLACE FUNCTION public.sync_song_request_votes() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  UPDATE public.song_requests SET vote_count = (SELECT count(*) FROM public.song_request_votes WHERE request_id = COALESCE(NEW.request_id, OLD.request_id))
  WHERE id = COALESCE(NEW.request_id, OLD.request_id);
  RETURN NULL;
END $$;
REVOKE EXECUTE ON FUNCTION public.sync_song_request_votes() FROM public, anon, authenticated;
CREATE TRIGGER song_request_votes_sync AFTER INSERT OR DELETE ON public.song_request_votes FOR EACH ROW EXECUTE FUNCTION public.sync_song_request_votes();

CREATE TABLE public.raag_suggestions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  song_id uuid REFERENCES public.songs(id) ON DELETE CASCADE,
  request_id uuid REFERENCES public.song_requests(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  suggested_raag text NOT NULL,
  reason text,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX ON public.raag_suggestions (user_id);
ALTER TABLE public.raag_suggestions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Own or curator sees suggestions" ON public.raag_suggestions FOR SELECT TO authenticated USING (user_id = (select auth.uid()) OR (select private.is_curator()));
CREATE POLICY "Suggest a raag" ON public.raag_suggestions FOR INSERT TO authenticated WITH CHECK (user_id = (select auth.uid()) AND status = 'pending');
CREATE POLICY "Curators moderate" ON public.raag_suggestions FOR UPDATE TO authenticated USING ((select private.is_curator()));

CREATE TABLE public.raag_follows (
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  raag text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, raag)
);
ALTER TABLE public.raag_follows ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Own follows" ON public.raag_follows FOR SELECT TO authenticated USING (user_id = (select auth.uid()));
CREATE POLICY "Follow" ON public.raag_follows FOR INSERT TO authenticated WITH CHECK (user_id = (select auth.uid()));
CREATE POLICY "Unfollow" ON public.raag_follows FOR DELETE TO authenticated USING (user_id = (select auth.uid()));

CREATE TABLE public.circle_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  raag text NOT NULL,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  author_name text,
  body text NOT NULL CHECK (char_length(body) BETWEEN 1 AND 2000),
  is_challenge_entry boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX ON public.circle_posts (raag, created_at DESC);
CREATE INDEX ON public.circle_posts (user_id);
ALTER TABLE public.circle_posts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Signed-in read circles" ON public.circle_posts FOR SELECT TO authenticated USING (true);
CREATE POLICY "Post in circles" ON public.circle_posts FOR INSERT TO authenticated WITH CHECK (user_id = (select auth.uid()));
CREATE POLICY "Delete own or admin" ON public.circle_posts FOR DELETE TO authenticated USING (user_id = (select auth.uid()) OR (select private.is_admin((select auth.uid()))));

REVOKE EXECUTE ON FUNCTION private.is_class_teacher(uuid), private.teacher_class_ids(), private.member_class_ids(), private.teacher_student_ids(), private.invite_code_matches(uuid,text), private.parent_child_ids(), private.parent_code_matches(uuid,text), private.visible_recording_ids(), private.is_curator() FROM public, anon;
GRANT USAGE ON SCHEMA private TO authenticated;
GRANT EXECUTE ON FUNCTION private.is_class_teacher(uuid), private.teacher_class_ids(), private.member_class_ids(), private.teacher_student_ids(), private.invite_code_matches(uuid,text), private.parent_child_ids(), private.parent_code_matches(uuid,text), private.visible_recording_ids(), private.is_curator() TO authenticated;

CREATE POLICY "Own practice audio upload" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'practice-recordings' AND (storage.foldername(name))[1] = (select auth.uid())::text);
CREATE POLICY "Own or teacher reads practice audio" ON storage.objects FOR SELECT TO authenticated USING (
  bucket_id = 'practice-recordings' AND (
    (storage.foldername(name))[1] = (select auth.uid())::text
    OR name IN (SELECT audio_path FROM public.practice_recordings WHERE id IN (select private.visible_recording_ids()))
    OR name IN (SELECT audio_path FROM public.teacher_references WHERE class_id IN (select private.member_class_ids()))
  ));
CREATE POLICY "Own practice audio delete" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'practice-recordings' AND (storage.foldername(name))[1] = (select auth.uid())::text);
