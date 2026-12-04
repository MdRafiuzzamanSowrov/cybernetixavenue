import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Trophy, Flag, User as UserIcon, Shield, GraduationCap } from "lucide-react";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Learner Dashboard — Cybernetix Academy" },
      { name: "description", content: "Track your Cybernetix Academy course enrollments, CTF solves and learning progress." },
      { property: "og:title", content: "Learner Dashboard — Cybernetix Academy" },
      { property: "og:description", content: "Your courses, challenge progress and points in Cybernetix Academy." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Dashboard,
});

interface Profile {
  username: string | null;
  display_name: string | null;
  bio: string | null;
  country: string | null;
}

interface Submission {
  id: string;
  lab_name: string;
  is_correct: boolean;
  points_awarded: number;
  created_at: string;
}

interface Enrollment {
  id: string;
  course_title: string;
  track: string | null;
  level: string | null;
  lessons: number | null;
  hours: number | null;
  created_at: string;
}

function Dashboard() {
  const { user, roles, isAdmin, loading, signOut } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [subs, setSubs] = useState<Submission[]>([]);
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);

  useEffect(() => {
    if (!loading && !user) navigate({ to: "/auth" });
  }, [user, loading, navigate]);

  useEffect(() => {
    if (!user) return;
    supabase
      .from("profiles")
      .select("username, display_name, bio, country")
      .eq("user_id", user.id)
      .maybeSingle()
      .then(({ data }) => setProfile(data));

    supabase
      .from("flag_submissions")
      .select("id, lab_name, is_correct, points_awarded, created_at")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(20)
      .then(({ data }) => setSubs(data ?? []));

    supabase
      .from("course_enrollments")
      .select("id, course_title, track, level, lessons, hours, created_at")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .then(({ data }) => setEnrollments(data ?? []));
  }, [user]);

  if (loading || !user) {
    return (
      <SiteLayout>
        <div className="mx-auto max-w-7xl px-4 py-16 font-mono text-sm text-muted-foreground">$ loading…</div>
      </SiteLayout>
    );
  }

  const totalPoints = subs.filter((s) => s.is_correct).reduce((sum, s) => sum + s.points_awarded, 0);
  const correctCount = subs.filter((s) => s.is_correct).length;

  return (
    <SiteLayout>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div>
            <p className="font-mono text-xs text-terminal mb-2">$ whoami</p>
            <h1 className="text-3xl font-bold">{profile?.display_name || profile?.username || user.email}</h1>
            <div className="flex items-center gap-2 mt-2">
              {roles.map((r) => (
                <Badge
                  key={r}
                  variant="outline"
                  className={`font-mono text-xs ${r === "admin" ? "border-warning/40 text-warning" : "border-primary/40 text-terminal"}`}
                >
                  {r}
                </Badge>
              ))}
            </div>
          </div>
          <div className="flex gap-2">
            {isAdmin && (
              <Button variant="outline" asChild className="font-mono">
                <Link to="/admin">
                  <Shield className="h-4 w-4 mr-2" /> Admin console
                </Link>
              </Button>
            )}
            <Button variant="ghost" onClick={() => signOut().then(() => navigate({ to: "/" }))} className="font-mono">
              Sign out
            </Button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3 mb-10">
          <Stat icon={<Trophy />} label="Total points" value={totalPoints.toString()} />
          <Stat icon={<Flag />} label="Flags captured" value={correctCount.toString()} />
          <Stat icon={<UserIcon />} label="Submissions" value={subs.length.toString()} />
        </div>

        <h2 className="text-xl font-bold mb-4">My courses</h2>
        {enrollments.length === 0 ? (
          <div className="rounded-lg border border-border bg-card p-8 text-center text-sm text-muted-foreground mb-10">
            You are not enrolled in any course yet. Browse{" "}
            <Link to="/courses" className="text-terminal hover:underline">courses</Link> — all of them are free.
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-10">
            {enrollments.map((e) => (
              <div key={e.id} className="rounded-lg border border-border bg-card p-5">
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="outline" className="font-mono text-xs">{e.track ?? "Course"}</Badge>
                  <Badge variant="outline" className="font-mono text-xs border-success/40 text-success">Enrolled</Badge>
                </div>
                <div className="font-semibold leading-tight flex items-start gap-2">
                  <GraduationCap className="h-4 w-4 mt-0.5 text-terminal shrink-0" />
                  {e.course_title}
                </div>
                <div className="mt-3 text-xs text-muted-foreground font-mono">
                  {e.lessons ?? 0} lessons · {e.hours ?? 0}h · {e.level ?? "—"}
                </div>
                <p className="mt-3 text-xs text-muted-foreground">
                  Instructions: work through the modules in order on the course page, then practise in the labs.
                </p>
                <Button variant="ghost" size="sm" asChild className="mt-3 w-full justify-start font-mono text-terminal hover:text-terminal hover:bg-primary/10">
                  <Link to="/courses">./open course →</Link>
                </Button>
              </div>
            ))}
          </div>
        )}

        <h2 className="text-xl font-bold mb-4">Recent submissions</h2>
        {subs.length === 0 ? (
          <div className="rounded-lg border border-border bg-card p-8 text-center text-sm text-muted-foreground">
            No submissions yet. Head to <Link to="/labs" className="text-terminal hover:underline">labs</Link>.
          </div>
        ) : (
          <div className="rounded-lg border border-border bg-card divide-y divide-border">
            {subs.map((s) => (
              <div key={s.id} className="p-4 flex items-center justify-between">
                <div>
                  <div className="font-medium">{s.lab_name}</div>
                  <div className="text-xs text-muted-foreground font-mono">{new Date(s.created_at).toLocaleString()}</div>
                </div>
                <div className="flex items-center gap-3">
                  {s.is_correct ? (
                    <span className="font-mono text-xs text-terminal">+{s.points_awarded} pts</span>
                  ) : (
                    <span className="font-mono text-xs text-destructive">incorrect</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </SiteLayout>
  );
}

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border bg-card p-6">
      <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-terminal [&>svg]:h-5 [&>svg]:w-5">
        {icon}
      </div>
      <div className="mt-4 text-3xl font-bold font-mono">{value}</div>
      <div className="text-sm text-muted-foreground">{label}</div>
    </div>
  );
}
