-- Challenges table
CREATE TABLE public.ctf_challenges (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  description text NOT NULL,
  category text NOT NULL DEFAULT 'misc',
  difficulty text NOT NULL DEFAULT 'easy',
  points integer NOT NULL DEFAULT 100,
  flag text NOT NULL,
  file_url text,
  is_active boolean NOT NULL DEFAULT true,
  created_by uuid NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.ctf_challenges ENABLE ROW LEVEL SECURITY;

-- Public can view active challenges (but NOT the flag column — handled at app layer via select)
CREATE POLICY "Anyone can view active challenges"
  ON public.ctf_challenges FOR SELECT
  USING (is_active = true OR public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can insert challenges"
  ON public.ctf_challenges FOR INSERT
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update challenges"
  ON public.ctf_challenges FOR UPDATE
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete challenges"
  ON public.ctf_challenges FOR DELETE
  USING (public.has_role(auth.uid(), 'admin'));

CREATE TRIGGER update_ctf_challenges_updated_at
  BEFORE UPDATE ON public.ctf_challenges
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Storage bucket for CTF challenge files
INSERT INTO storage.buckets (id, name, public)
VALUES ('ctf-files', 'ctf-files', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public can read ctf files"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'ctf-files');

CREATE POLICY "Admins can upload ctf files"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'ctf-files' AND public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update ctf files"
  ON storage.objects FOR UPDATE
  USING (bucket_id = 'ctf-files' AND public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete ctf files"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'ctf-files' AND public.has_role(auth.uid(), 'admin'));