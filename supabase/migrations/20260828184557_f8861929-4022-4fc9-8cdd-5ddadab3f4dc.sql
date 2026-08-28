CREATE TABLE public.course_enrollments (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  course_title TEXT NOT NULL,
  track TEXT,
  level TEXT,
  lessons INTEGER,
  hours INTEGER,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (user_id, course_title)
);
GRANT SELECT, INSERT, DELETE ON public.course_enrollments TO authenticated;
GRANT ALL ON public.course_enrollments TO service_role;
ALTER TABLE public.course_enrollments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users view own enrollments" ON public.course_enrollments FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Users create own enrollments" ON public.course_enrollments FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users delete own enrollments" ON public.course_enrollments FOR DELETE TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Admins view all enrollments" ON public.course_enrollments FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));