ALTER TABLE public.ctf_challenges ADD COLUMN IF NOT EXISTS hint text;

DROP VIEW IF EXISTS public.ctf_challenges_public;

CREATE VIEW public.ctf_challenges_public
WITH (security_invoker = off) AS
SELECT id, title, slug, description, category, difficulty, points, file_url, hint, is_active, created_at, updated_at
FROM public.ctf_challenges
WHERE is_active = true;

GRANT SELECT ON public.ctf_challenges_public TO anon, authenticated;
GRANT ALL ON public.ctf_challenges_public TO service_role;