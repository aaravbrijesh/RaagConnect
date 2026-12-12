CREATE OR REPLACE FUNCTION public.guard_booking_status()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE uid uuid := auth.uid(); privileged boolean; free boolean;
BEGIN
  IF uid IS NULL THEN RETURN NEW; END IF; -- server-side (service role) fulfillment
  IF TG_TABLE_NAME = 'bookings' THEN
    SELECT (e.user_id = uid) OR private.is_admin(uid),
           COALESCE(e.price_cents,0) = 0 AND COALESCE(e.price,0) = 0
             AND COALESCE(jsonb_array_length(CASE WHEN jsonb_typeof(e.price_tiers)='array' THEN e.price_tiers ELSE '[]'::jsonb END),0) = 0
      INTO privileged, free FROM events e WHERE e.id = NEW.event_id;
  ELSE
    SELECT (c.user_id = uid) OR private.is_admin(uid),
           COALESCE(c.price_cents,0) = 0 AND COALESCE(c.price,0) = 0
      INTO privileged, free FROM classes c WHERE c.id = NEW.class_id;
  END IF;
  IF COALESCE(privileged,false) THEN RETURN NEW; END IF;
  IF TG_OP = 'INSERT' THEN
    IF NEW.status = 'confirmed' AND NOT COALESCE(free,false) THEN
      RAISE EXCEPTION 'Paid bookings must be confirmed by payment or the host';
    END IF;
  ELSIF NEW.status IS DISTINCT FROM OLD.status AND NEW.status <> 'cancelled' THEN
    RAISE EXCEPTION 'You can only cancel your own booking';
  END IF;
  RETURN NEW;
END $$;
REVOKE ALL ON FUNCTION public.guard_booking_status() FROM PUBLIC, anon, authenticated;

CREATE TRIGGER guard_booking_status BEFORE INSERT OR UPDATE ON public.bookings
  FOR EACH ROW EXECUTE FUNCTION public.guard_booking_status();
CREATE TRIGGER guard_class_booking_status BEFORE INSERT OR UPDATE ON public.class_bookings
  FOR EACH ROW EXECUTE FUNCTION public.guard_booking_status();

CREATE OR REPLACE FUNCTION public.guard_volunteer_slots()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE needed int; taken int;
BEGIN
  IF NEW.quantity IS NULL OR NEW.quantity < 1 THEN RAISE EXCEPTION 'Quantity must be at least 1'; END IF;
  SELECT slots_needed INTO needed FROM event_volunteer_roles WHERE id = NEW.role_id FOR UPDATE;
  SELECT COALESCE(sum(quantity),0) INTO taken FROM event_volunteer_signups
   WHERE role_id = NEW.role_id AND id IS DISTINCT FROM NEW.id;
  IF needed IS NOT NULL AND taken + NEW.quantity > needed THEN
    RAISE EXCEPTION 'Only % spot(s) left', GREATEST(needed - taken, 0);
  END IF;
  RETURN NEW;
END $$;
REVOKE ALL ON FUNCTION public.guard_volunteer_slots() FROM PUBLIC, anon, authenticated;
CREATE TRIGGER guard_volunteer_slots BEFORE INSERT OR UPDATE ON public.event_volunteer_signups
  FOR EACH ROW EXECUTE FUNCTION public.guard_volunteer_slots();