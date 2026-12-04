import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Flag, Trophy, ExternalLink, Loader2, CheckCircle2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";

export const Route = createFileRoute("/labs")({
  head: () => ({
    meta: [
      { title: "CTF Labs — Cybernetix_Avenue" },
      { name: "description", content: "Hundreds of hands-on capture-the-flag challenges across web, pwn, crypto, forensics, stego and reverse engineering." },
      { property: "og:title", content: "CTF Labs — Cybernetix_Avenue" },
      { property: "og:description", content: "Real CTF challenges sourced from competitions worldwide. Download, solve, submit." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: LabsPage,
});

type Challenge = {
  id: string;
  title: string;
  slug: string;
  description: string;
  category: string;
  difficulty: string;
  points: number;
  file_url: string | null;
};

const diffColor: Record<string, string> = {
  easy: "text-success border-success/40",
  medium: "text-warning border-warning/40",
  hard: "text-destructive border-destructive/40",
};

function LabsPage() {
  const { user } = useAuth();
  const [items, setItems] = useState<Challenge[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("all");
  const [flagInputs, setFlagInputs] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState<Record<string, boolean>>({});
  const [solved, setSolved] = useState<Set<string>>(new Set());

  useEffect(() => {
    (async () => {
      const { data, error } = await (supabase as any)
        .from("ctf_challenges_public")
        .select("id,title,slug,description,category,difficulty,points,file_url")
        .order("category", { ascending: true })
        .order("title", { ascending: true })
        .limit(1000);
      if (!error && data) setItems(data as Challenge[]);
      setLoading(false);
    })();
  }, []);

  useEffect(() => {
    if (!user) {
      setSolved(new Set());
      return;
    }
    (async () => {
      const { data } = await supabase
        .from("flag_submissions")
        .select("lab_slug")
        .eq("user_id", user.id)
        .eq("is_correct", true);
      if (data) setSolved(new Set(data.map((d) => d.lab_slug)));
    })();
  }, [user]);

  const categories = useMemo(() => {
    const s = new Set(items.map((i) => i.category));
    return ["all", ...Array.from(s).sort()];
  }, [items]);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return items.filter((i) => {
      if (cat !== "all" && i.category !== cat) return false;
      if (!term) return true;
      return (
        i.title.toLowerCase().includes(term) ||
        i.description.toLowerCase().includes(term) ||
        i.category.toLowerCase().includes(term)
      );
    });
  }, [items, q, cat]);

  const submitFlag = async (c: Challenge) => {
    if (!user) {
      toast.error("Please sign in to submit flags");
      return;
    }
    const submitted = (flagInputs[c.id] ?? "").trim();
    if (!submitted) {
      toast.error("Enter a flag first");
      return;
    }
    setSubmitting((s) => ({ ...s, [c.id]: true }));
    const { data, error } = await (supabase as any).rpc("submit_flag", {
      _slug: c.slug,
      _submitted_flag: submitted,
    });
    setSubmitting((s) => ({ ...s, [c.id]: false }));
    if (error) {
      toast.error("Submission failed", { description: error.message });
      return;
    }
    const result = Array.isArray(data) ? data[0] : data;
    const isCorrect = !!result?.is_correct;
    if (isCorrect) {
      toast.success(`Correct! +${c.points} pts`, { description: c.title });
      setSolved((prev) => new Set(prev).add(c.slug));
      setFlagInputs((f) => ({ ...f, [c.id]: "" }));
    } else {
      toast.error("Incorrect flag", { description: "Keep trying!" });
    }
  };

  return (
    <SiteLayout>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-end justify-between flex-wrap gap-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-terminal mb-3">$ nmap -p- challenges</p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">CTF Labs</h1>
            <p className="mt-3 text-muted-foreground">
              {items.length} real challenges sourced from competitions worldwide. Download the files, solve, and submit.
            </p>
          </div>
          <Link to="/leaderboard" className="rounded-lg border border-border bg-card px-5 py-3 hover:border-primary/40 transition-colors">
            <div className="flex items-center gap-2 text-sm">
              <Trophy className="h-4 w-4 text-terminal" />
              <span>View leaderboard →</span>
            </div>
          </Link>
        </div>

        <div className="mt-8 flex flex-wrap gap-3 items-center">
          <Input
            placeholder="Search challenges…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="w-full sm:max-w-xs"
          />
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`px-3 py-1.5 rounded-md border text-xs font-mono uppercase tracking-wider transition-colors ${
                  cat === c
                    ? "border-terminal/60 bg-terminal/10 text-terminal"
                    : "border-border hover:border-primary/40 text-muted-foreground"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <span className="text-xs text-muted-foreground ml-auto">{filtered.length} shown</span>
        </div>

        {loading ? (
          <div className="mt-12 flex items-center justify-center text-muted-foreground">
            <Loader2 className="h-5 w-5 animate-spin mr-2" /> Loading challenges…
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((c) => {
              const isSolved = solved.has(c.slug);
              return (
                <div
                  key={c.id}
                  className={`min-w-0 rounded-lg border p-4 sm:p-5 transition-colors flex flex-col ${
                    isSolved ? "border-success/50 bg-success/5" : "border-border bg-card hover:border-primary/40"
                  }`}
                >
                  <div className="flex items-start gap-2 mb-2">
                    {isSolved ? (
                      <CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-1" />
                    ) : (
                      <Flag className="h-4 w-4 text-terminal shrink-0 mt-1" />
                    )}
                    <h3 className="min-w-0 break-words [overflow-wrap:anywhere] font-semibold leading-snug">{c.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-3">
                    <Badge variant="outline" className="font-mono text-[10px] uppercase">{c.category}</Badge>
                    <Badge variant="outline" className={`font-mono text-[10px] uppercase ${diffColor[c.difficulty] ?? ""}`}>{c.difficulty}</Badge>
                    <Badge variant="outline" className="font-mono text-[10px] text-terminal">{c.points} pts</Badge>
                  </div>
                  <p className="flex-1 break-words [overflow-wrap:anywhere] text-sm text-muted-foreground">{c.description}</p>
                  {c.file_url && (
                    <a
                      href={c.file_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-mono text-terminal hover:underline"
                    >
                      <ExternalLink className="h-3 w-3" /> Download / View files
                    </a>
                  )}

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      submitFlag(c);
                    }}
                    className="mt-4 flex flex-col gap-2 sm:flex-row"
                  >
                    <Input
                      placeholder={isSolved ? "Solved ✓" : "flag{...}"}
                      value={flagInputs[c.id] ?? ""}
                      onChange={(e) => setFlagInputs((f) => ({ ...f, [c.id]: e.target.value }))}
                      disabled={isSolved || submitting[c.id]}
                      className="h-10 min-w-0 flex-1 font-mono text-base sm:h-9 sm:text-xs"
                    />
                    <Button
                      type="submit"
                      size="sm"
                      disabled={isSolved || submitting[c.id]}
                      className="w-full shrink-0 sm:w-auto"
                    >
                      {submitting[c.id] ? <Loader2 className="h-3 w-3 animate-spin" /> : "Submit"}
                    </Button>
                  </form>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </SiteLayout>
  );
}
