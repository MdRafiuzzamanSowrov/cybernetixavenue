ALTER VIEW public.ctf_challenges_public SET (security_invoker = off);
GRANT SELECT ON public.ctf_challenges_public TO anon, authenticated;