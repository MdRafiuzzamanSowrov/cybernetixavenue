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
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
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

        <div className="mt-10 overflow-hidden rounded-lg border border-border bg-card">
          <div className="grid grid-cols-12 gap-2 px-3 py-3 bg-muted/30 text-[10px] font-mono uppercase text-muted-foreground sm:gap-4 sm:px-6 sm:text-xs">
            <div className="col-span-2 sm:col-span-1">Rank</div>
            <div className="col-span-4 sm:col-span-6">Player</div>
            <div className="col-span-2 text-right sm:col-span-2">Solves</div>
            <div className="col-span-4 text-right sm:col-span-3">Points</div>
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
                className="grid grid-cols-12 items-center gap-2 border-t border-border/60 px-3 py-4 transition-colors hover:bg-muted/20 sm:gap-4 sm:px-6"
              >
                <div className="col-span-2 flex items-center sm:col-span-1">{rankIcon(i)}</div>
                <div className="col-span-4 flex min-w-0 items-center gap-2 sm:col-span-6 sm:gap-3">
                  <Avatar className="h-8 w-8 shrink-0 sm:h-9 sm:w-9">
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
                <div className="col-span-2 text-right font-mono text-sm text-muted-foreground sm:col-span-2">
                  {r.solves}
                </div>
                <div className="col-span-4 text-right sm:col-span-3">
                  <Badge variant="outline" className="max-w-full whitespace-normal break-words font-mono text-[10px] text-terminal border-terminal/40 sm:text-xs">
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
