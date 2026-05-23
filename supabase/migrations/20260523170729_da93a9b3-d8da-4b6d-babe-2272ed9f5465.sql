
-- 1. Replace public SELECT policy on ctf_challenges with admin-only
DROP POLICY IF EXISTS "Anyone can view active challenges" ON public.ctf_challenges;

CREATE POLICY "Admins can view all challenges"
ON public.ctf_challenges
FOR SELECT
USING (has_role(auth.uid(), 'admin'::app_role));

-- 2. Public view that excludes the flag column
CREATE OR REPLACE VIEW public.ctf_challenges_public
WITH (security_invoker = on) AS
SELECT id, title, slug, description, category, difficulty, points, file_url, is_active, created_at, updated_at
FROM public.ctf_challenges
WHERE is_active = true;

GRANT SELECT ON public.ctf_challenges_public TO anon, authenticated;

-- 3. Server-side flag validation RPC (records submission + returns correctness)
CREATE OR REPLACE FUNCTION public.submit_flag(_slug text, _submitted_flag text)
RETURNS TABLE(is_correct boolean, points_awarded integer)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  _challenge public.ctf_challenges%ROWTYPE;
  _uid uuid := auth.uid();
  _correct boolean;
  _pts integer;
BEGIN
  IF _uid IS NULL THEN
    RAISE EXCEPTION 'Authentication required';
  END IF;

  SELECT * INTO _challenge FROM public.ctf_challenges
    WHERE slug = _slug AND is_active = true;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Challenge not found';
  END IF;

  _correct := (_submitted_flag = _challenge.flag);
  _pts := CASE WHEN _correct THEN _challenge.points ELSE 0 END;

  INSERT INTO public.flag_submissions (user_id, lab_slug, lab_name, is_correct, points_awarded)
  VALUES (_uid, _challenge.slug, _challenge.title, _correct, _pts);

  RETURN QUERY SELECT _correct, _pts;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.submit_flag(text, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.submit_flag(text, text) TO authenticated;
