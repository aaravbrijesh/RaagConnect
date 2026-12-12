CREATE TABLE public.community_preferences (user_id uuid PRIMARY KEY, over_13 boolean NOT NULL DEFAULT false, created_at timestamptz NOT NULL DEFAULT now());
GRANT SELECT,INSERT,UPDATE,DELETE ON public.community_preferences TO authenticated;
GRANT ALL ON public.community_preferences TO service_role;
ALTER TABLE public.community_preferences ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Read own community choice" ON public.community_preferences FOR SELECT TO authenticated USING (user_id=(select auth.uid()));
CREATE POLICY "Create own community choice" ON public.community_preferences FOR INSERT TO authenticated WITH CHECK (user_id=(select auth.uid()));
CREATE POLICY "Edit own community choice" ON public.community_preferences FOR UPDATE TO authenticated USING (user_id=(select auth.uid())) WITH CHECK (user_id=(select auth.uid()));
CREATE POLICY "Remove own community choice" ON public.community_preferences FOR DELETE TO authenticated USING (user_id=(select auth.uid()));
DROP POLICY "Post in circles" ON public.circle_posts;
CREATE POLICY "Post in circles" ON public.circle_posts FOR INSERT TO authenticated WITH CHECK (user_id=(select auth.uid()) AND exists(select 1 from public.community_preferences WHERE user_id=(select auth.uid()) AND over_13));
CREATE TABLE public.artist_follows (user_id uuid NOT NULL, artist_id uuid NOT NULL REFERENCES public.artists(id) ON DELETE CASCADE, created_at timestamptz NOT NULL DEFAULT now(), PRIMARY KEY(user_id,artist_id));
CREATE INDEX artist_follows_artist_id_idx ON public.artist_follows(artist_id);
GRANT SELECT,INSERT,DELETE ON public.artist_follows TO authenticated;
GRANT ALL ON public.artist_follows TO service_role;
ALTER TABLE public.artist_follows ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Read own artist follows" ON public.artist_follows FOR SELECT TO authenticated USING (user_id=(select auth.uid()));
CREATE POLICY "Follow artists" ON public.artist_follows FOR INSERT TO authenticated WITH CHECK (user_id=(select auth.uid()));
CREATE POLICY "Unfollow artists" ON public.artist_follows FOR DELETE TO authenticated USING (user_id=(select auth.uid()));
CREATE FUNCTION public.join_practice_class(_code text,_display_name text DEFAULT 'Student') RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE cid uuid; uid uuid := auth.uid(); BEGIN
IF uid IS NULL THEN RAISE EXCEPTION 'Sign in required'; END IF;
SELECT class_id INTO cid FROM public.class_invites WHERE code=trim(_code);
IF cid IS NULL THEN RAISE EXCEPTION 'Invalid invite code'; END IF;
IF NOT EXISTS(SELECT 1 FROM public.class_members WHERE class_id=cid AND user_id=uid) THEN
INSERT INTO public.class_members(class_id,user_id,display_name,invite_code) VALUES(cid,uid,left(trim(_display_name),80),trim(_code)); END IF;
RETURN cid; END $$;
REVOKE EXECUTE ON FUNCTION public.join_practice_class(text,text) FROM public,anon;
GRANT EXECUTE ON FUNCTION public.join_practice_class(text,text) TO authenticated,service_role;
CREATE FUNCTION public.link_practice_parent(_code text) RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE sid uuid; uid uuid := auth.uid(); BEGIN
IF uid IS NULL THEN RAISE EXCEPTION 'Sign in required'; END IF;
SELECT student_id INTO sid FROM public.parent_codes WHERE code=trim(_code);
IF sid IS NULL OR sid=uid THEN RAISE EXCEPTION 'Invalid parent code'; END IF;
IF NOT EXISTS(SELECT 1 FROM public.parent_links WHERE parent_id=uid AND student_id=sid) THEN INSERT INTO public.parent_links(parent_id,student_id,code) VALUES(uid,sid,trim(_code)); END IF;
RETURN sid; END $$;
REVOKE EXECUTE ON FUNCTION public.link_practice_parent(text) FROM public,anon;
GRANT EXECUTE ON FUNCTION public.link_practice_parent(text) TO authenticated,service_role;
CREATE FUNCTION public.moderate_raag_suggestion(_id uuid,_approve boolean) RETURNS void LANGUAGE plpgsql SECURITY INVOKER SET search_path=public AS $$
DECLARE s public.raag_suggestions; BEGIN
IF NOT private.is_curator() THEN RAISE EXCEPTION 'Teacher or admin required'; END IF;
SELECT * INTO s FROM public.raag_suggestions WHERE id=_id AND status='pending' FOR UPDATE;
IF s.id IS NULL THEN RAISE EXCEPTION 'Suggestion already reviewed'; END IF;
IF _approve AND s.song_id IS NOT NULL THEN UPDATE public.songs SET raag=s.suggested_raag,verification='verified' WHERE id=s.song_id; END IF;
IF _approve AND s.request_id IS NOT NULL THEN RAISE EXCEPTION 'Resolve request from the song queue'; END IF;
UPDATE public.raag_suggestions SET status=CASE WHEN _approve THEN 'approved' ELSE 'rejected' END WHERE id=_id;
END $$;
REVOKE EXECUTE ON FUNCTION public.moderate_raag_suggestion(uuid,boolean) FROM public,anon;
GRANT EXECUTE ON FUNCTION public.moderate_raag_suggestion(uuid,boolean) TO authenticated,service_role;
CREATE FUNCTION public.resolve_song_request(_id uuid,_raag text,_why text DEFAULT '') RETURNS uuid LANGUAGE plpgsql SECURITY INVOKER SET search_path=public AS $$
DECLARE req public.song_requests; sid uuid; BEGIN
IF NOT private.is_curator() THEN RAISE EXCEPTION 'Teacher or admin required'; END IF;
IF length(trim(_raag))=0 THEN RAISE EXCEPTION 'Raag required'; END IF;
SELECT * INTO req FROM public.song_requests WHERE id=_id AND status='open' FOR UPDATE;
IF req.id IS NULL THEN RAISE EXCEPTION 'Request already resolved'; END IF;
INSERT INTO public.songs(title,singer,raag,why_fits,verification,added_by) VALUES(req.title,req.artist,trim(_raag),left(_why,3000),'verified',auth.uid()) RETURNING id INTO sid;
UPDATE public.song_requests SET status='resolved',song_id=sid WHERE id=_id;
RETURN sid; END $$;
REVOKE EXECUTE ON FUNCTION public.resolve_song_request(uuid,text,text) FROM public,anon;
GRANT EXECUTE ON FUNCTION public.resolve_song_request(uuid,text,text) TO authenticated,service_role;