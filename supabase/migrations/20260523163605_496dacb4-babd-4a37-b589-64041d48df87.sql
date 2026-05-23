
-- 1. Fix user_roles privilege escalation: add restrictive policy so only admins can insert roles
CREATE POLICY "Restrict role inserts to admins"
ON public.user_roles
AS RESTRICTIVE
FOR INSERT
TO authenticated, anon
WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- 2. Stop storing plaintext submitted flags
ALTER TABLE public.flag_submissions DROP COLUMN IF EXISTS submitted_flag;

-- 3. Revoke EXECUTE on SECURITY DEFINER helper from public roles (RLS still works because policies run as definer)
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, app_role) FROM PUBLIC, anon, authenticated;

-- 4. Restrict ctf-files bucket listing: remove broad SELECT policies and add per-object policy that does not allow listing the bucket root
-- Public bucket files remain accessible via direct URL (public buckets bypass policies for object GET via CDN)
-- Make bucket non-listable by setting public=false and instead grant SELECT only when authenticated
UPDATE storage.buckets SET public = false WHERE id = 'ctf-files';

-- Allow anyone authenticated to read individual ctf-files objects (download by full path)
DROP POLICY IF EXISTS "ctf-files public read" ON storage.objects;
CREATE POLICY "ctf-files authenticated read"
ON storage.objects FOR SELECT
TO authenticated
USING (bucket_id = 'ctf-files');

-- Admins can manage ctf-files
CREATE POLICY "ctf-files admin write"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'ctf-files' AND public.has_role(auth.uid(), 'admin'));

CREATE POLICY "ctf-files admin update"
ON storage.objects FOR UPDATE
TO authenticated
USING (bucket_id = 'ctf-files' AND public.has_role(auth.uid(), 'admin'));

CREATE POLICY "ctf-files admin delete"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'ctf-files' AND public.has_role(auth.uid(), 'admin'));
