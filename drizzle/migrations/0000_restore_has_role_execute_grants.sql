GRANT EXECUTE ON FUNCTION public.has_role(uuid, app_role) TO anon, authenticated;
REVOKE ALL ON public.user_roles FROM anon;
GRANT SELECT ON public.user_roles TO authenticated;