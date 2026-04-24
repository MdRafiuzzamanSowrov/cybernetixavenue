import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { Trophy, Medal, Award, Flag } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/leaderboard")({
  head: () => ({
    meta: [
      { title: "Leaderboard — Cybernetix_Avenue" },
      {
        name: "description",
        content:
          "Top hackers ranked by CTF points. Solve challenges, capture flags, climb the global leaderboard.",
      },
      { property: "og:title", content: "Leaderboard — Cybernetix_Avenue" },
      {
        property: "og:description",
        content: "Global ranking of CTF players by points and solves.",
      },
    ],
  }),
  component: LeaderboardPage,
});

type Row = {
  user_id: string;
  display_name: string | null;
  username: string | null;
  avatar_url: string | null;
  country: string | null;
  points: number;
  solves: number;
};

function LeaderboardPage() {
  const [rows, setRows] = useState<Row[] | null>(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      const { data: subs } = await supabase
        .from("flag_submissions")
        .select("user_id, points_awarded, is_correct, lab_slug")
        .eq("is_correct", true);

      const agg = new Map<string, { points: number; solves: Set<string> }>();
      (subs ?? []).forEach((s) => {
        const cur = agg.get(s.user_id) ?? { points: 0, solves: new Set() };
        cur.points += s.points_awarded ?? 0;
        cur.solves.add(s.lab_slug);
        agg.set(s.user_id, cur);
      });

      const ids = Array.from(agg.keys());
      let profiles: Array<{
        user_id: string;
        display_name: string | null;
        username: string | null;
        avatar_url: string | null;
        country: string | null;
      }> = [];
      if (ids.length) {
        const { data } = await supabase
          .from("profiles")
          .select("user_id, display_name, username, avatar_url, country")
          .in("user_id", ids);
        profiles = data ?? [];
      }

      const merged: Row[] = ids.map((id) => {
        const p = profiles.find((x) => x.user_id === id);
        const a = agg.get(id)!;
        return {
          user_id: id,
          display_name: p?.display_name ?? null,
          username: p?.username ?? null,
          avatar_url: p?.avatar_url ?? null,
          country: p?.country ?? null,
          points: a.points,
          solves: a.solves.size,
        };
      });
      merged.sort((a, b) => b.points - a.points || b.solves - a.solves);
      if (mounted) setRows(merged);
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const rankIcon = (i: number) => {
    if (i === 0) return <Trophy className="h-5 w-5 text-warning" />;
    if (i === 1) return <Medal className="h-5 w-5 text-muted-foreground" />;
    if (i === 2) return <Award className="h-5 w-5 text-terminal" />;
    return <span className="font-mono text-sm text-muted-foreground">#{i + 1}</span>;
  };

  return (
    <SiteLayout>
      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-2xl">
          <p className="font-mono text-xs text-terminal mb-3">$ cat /var/log/scores</p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Leaderboard</h1>
          <p className="mt-3 text-muted-foreground">
            Global ranking by captured flags. Solve more, climb higher.
          </p>
        </div>

        <div className="mt-10 rounded-lg border border-border bg-card overflow-hidden">
          <div className="grid grid-cols-12 gap-4 px-6 py-3 bg-muted/30 text-xs font-mono uppercase tracking-wider text-muted-foreground">
            <div className="col-span-1">Rank</div>
            <div className="col-span-6">Player</div>
            <div className="col-span-2 text-right">Solves</div>
            <div className="col-span-3 text-right">Points</div>
          </div>

          {rows === null && (
            <div className="p-6 space-y-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="h-12 w-full" />
              ))}
            </div>
          )}

          {rows && rows.length === 0 && (
            <div className="p-12 text-center text-muted-foreground">
              <Flag className="h-8 w-8 mx-auto mb-3 text-terminal" />
              No flags captured yet. Be the first.
            </div>
          )}

          {rows?.map((r, i) => {
            const name = r.display_name || r.username || "Anonymous";
            const initials = name.slice(0, 2).toUpperCase();
            return (
              <div
                key={r.user_id}
                className="grid grid-cols-12 gap-4 px-6 py-4 border-t border-border/60 hover:bg-muted/20 transition-colors items-center"
              >
                <div className="col-span-1 flex items-center">{rankIcon(i)}</div>
                <div className="col-span-6 flex items-center gap-3 min-w-0">
                  <Avatar className="h-9 w-9">
                    {r.avatar_url && <AvatarImage src={r.avatar_url} alt={name} />}
                    <AvatarFallback className="text-xs font-mono">{initials}</AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <div className="font-medium truncate">{name}</div>
                    {r.country && (
                      <div className="text-xs text-muted-foreground font-mono">{r.country}</div>
                    )}
                  </div>
                </div>
                <div className="col-span-2 text-right font-mono text-sm text-muted-foreground">
                  {r.solves}
                </div>
                <div className="col-span-3 text-right">
                  <Badge variant="outline" className="font-mono text-terminal border-terminal/40">
                    {r.points.toLocaleString()} pts
                  </Badge>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </SiteLayout>
  );
}
