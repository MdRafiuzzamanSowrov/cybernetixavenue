import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Shield, Users, Flag } from "lucide-react";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [{ title: "Admin Console — Cybernetix_Avenue" }],
  }),
  component: AdminPage,
});

interface ProfileRow {
  user_id: string;
  username: string | null;
  display_name: string | null;
  country: string | null;
  created_at: string;
}

interface RoleRow {
  user_id: string;
  role: "admin" | "moderator" | "learner";
}

interface SubmissionRow {
  id: string;
  user_id: string;
  lab_name: string;
  submitted_flag: string;
  is_correct: boolean;
  points_awarded: number;
  created_at: string;
}

function AdminPage() {
  const { user, isAdmin, loading, refreshRoles } = useAuth();
  const navigate = useNavigate();
  const [profiles, setProfiles] = useState<ProfileRow[]>([]);
  const [roles, setRoles] = useState<RoleRow[]>([]);
  const [subs, setSubs] = useState<SubmissionRow[]>([]);
  const [tab, setTab] = useState<"users" | "submissions">("users");

  useEffect(() => {
    if (loading) return;
    if (!user) {
      navigate({ to: "/auth" });
      return;
    }
    if (!isAdmin) {
      toast.error("Admin access required");
      navigate({ to: "/dashboard" });
    }
  }, [user, isAdmin, loading, navigate]);

  const loadData = async () => {
    const [{ data: p }, { data: r }, { data: s }] = await Promise.all([
      supabase.from("profiles").select("user_id, username, display_name, country, created_at").order("created_at", { ascending: false }),
      supabase.from("user_roles").select("user_id, role"),
      supabase.from("flag_submissions").select("*").order("created_at", { ascending: false }).limit(100),
    ]);
    setProfiles(p ?? []);
    setRoles((r ?? []) as RoleRow[]);
    setSubs((s ?? []) as SubmissionRow[]);
  };

  useEffect(() => {
    if (isAdmin) loadData();
  }, [isAdmin]);

  const rolesFor = (uid: string) => roles.filter((r) => r.user_id === uid).map((r) => r.role);

  const toggleAdmin = async (uid: string) => {
    const has = rolesFor(uid).includes("admin");
    if (has) {
      const { error } = await supabase.from("user_roles").delete().eq("user_id", uid).eq("role", "admin");
      if (error) return toast.error(error.message);
      toast.success("Admin role removed");
    } else {
      const { error } = await supabase.from("user_roles").insert({ user_id: uid, role: "admin" });
      if (error) return toast.error(error.message);
      toast.success("Admin role granted");
    }
    await loadData();
    if (uid === user?.id) await refreshRoles();
  };

  if (loading || !isAdmin) {
    return (
      <SiteLayout>
        <div className="mx-auto max-w-7xl px-4 py-16 font-mono text-sm text-muted-foreground">$ verifying access…</div>
      </SiteLayout>
    );
  }

  return (
    <SiteLayout>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <p className="font-mono text-xs text-terminal mb-2">$ sudo ./admin --console</p>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <Shield className="h-7 w-7 text-warning" /> Admin Console
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">Full visibility across users, roles, and flag submissions.</p>
        </div>

        <div className="grid gap-4 md:grid-cols-3 mb-8">
          <Stat icon={<Users />} label="Registered users" value={profiles.length.toString()} />
          <Stat icon={<Shield />} label="Admins" value={roles.filter((r) => r.role === "admin").length.toString()} />
          <Stat icon={<Flag />} label="Flag submissions" value={subs.length.toString()} />
        </div>

        <div className="flex gap-2 mb-4 border-b border-border">
          <TabBtn active={tab === "users"} onClick={() => setTab("users")}>Users ({profiles.length})</TabBtn>
          <TabBtn active={tab === "submissions"} onClick={() => setTab("submissions")}>Submissions ({subs.length})</TabBtn>
        </div>

        {tab === "users" && (
          <div className="rounded-lg border border-border bg-card overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/30 font-mono text-xs uppercase text-muted-foreground">
                <tr>
                  <th className="text-left p-3">User</th>
                  <th className="text-left p-3">Country</th>
                  <th className="text-left p-3">Roles</th>
                  <th className="text-left p-3">Joined</th>
                  <th className="text-right p-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {profiles.map((p) => {
                  const ur = rolesFor(p.user_id);
                  return (
                    <tr key={p.user_id} className="hover:bg-muted/20">
                      <td className="p-3">
                        <div className="font-medium">{p.display_name || p.username || "—"}</div>
                        <div className="text-xs text-muted-foreground font-mono">@{p.username ?? "?"}</div>
                      </td>
                      <td className="p-3 text-muted-foreground">{p.country || "—"}</td>
                      <td className="p-3">
                        <div className="flex gap-1 flex-wrap">
                          {ur.map((r) => (
                            <Badge
                              key={r}
                              variant="outline"
                              className={`font-mono text-xs ${r === "admin" ? "border-warning/40 text-warning" : "border-primary/40 text-terminal"}`}
                            >
                              {r}
                            </Badge>
                          ))}
                        </div>
                      </td>
                      <td className="p-3 text-xs text-muted-foreground font-mono">
                        {new Date(p.created_at).toLocaleDateString()}
                      </td>
                      <td className="p-3 text-right">
                        <Button size="sm" variant="outline" onClick={() => toggleAdmin(p.user_id)} className="font-mono text-xs">
                          {ur.includes("admin") ? "Revoke admin" : "Grant admin"}
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {tab === "submissions" && (
          <div className="rounded-lg border border-border bg-card overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/30 font-mono text-xs uppercase text-muted-foreground">
                <tr>
                  <th className="text-left p-3">User</th>
                  <th className="text-left p-3">Lab</th>
                  <th className="text-left p-3">Flag</th>
                  <th className="text-left p-3">Result</th>
                  <th className="text-left p-3">When</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {subs.map((s) => {
                  const p = profiles.find((x) => x.user_id === s.user_id);
                  return (
                    <tr key={s.id} className="hover:bg-muted/20">
                      <td className="p-3 font-mono text-xs">@{p?.username ?? s.user_id.slice(0, 8)}</td>
                      <td className="p-3">{s.lab_name}</td>
                      <td className="p-3 font-mono text-xs text-muted-foreground truncate max-w-[200px]">{s.submitted_flag}</td>
                      <td className="p-3">
                        {s.is_correct ? (
                          <span className="font-mono text-xs text-terminal">✓ +{s.points_awarded}</span>
                        ) : (
                          <span className="font-mono text-xs text-destructive">✗ wrong</span>
                        )}
                      </td>
                      <td className="p-3 text-xs text-muted-foreground font-mono">
                        {new Date(s.created_at).toLocaleString()}
                      </td>
                    </tr>
                  );
                })}
                {subs.length === 0 && (
                  <tr><td colSpan={5} className="p-8 text-center text-sm text-muted-foreground">No submissions yet.</td></tr>
                )}
              </tbody>
            </table>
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

function TabBtn({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 text-sm font-mono border-b-2 transition-colors -mb-px ${
        active ? "border-terminal text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"
      }`}
    >
      {children}
    </button>
  );
}
