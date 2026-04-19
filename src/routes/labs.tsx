import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Badge } from "@/components/ui/badge";
import { Flag, Trophy } from "lucide-react";

export const Route = createFileRoute("/labs")({
  head: () => ({
    meta: [
      { title: "CTF Labs — Cybernetix_Avenue" },
      { name: "description", content: "Hands-on capture-the-flag challenges across web, pwn, crypto, and forensics. Submit flags, climb the leaderboard." },
      { property: "og:title", content: "CTF Labs — Cybernetix_Avenue" },
      { property: "og:description", content: "Hundreds of CTF challenges with server-side flag validation and global leaderboards." },
    ],
  }),
  component: LabsPage,
});

const challenges = [
  { name: "Auth Bypass Classic", category: "Web", difficulty: "Easy", points: 100, solves: 4821 },
  { name: "JWT None Algorithm", category: "Web", difficulty: "Easy", points: 150, solves: 3240 },
  { name: "Format String Madness", category: "Pwn", difficulty: "Hard", points: 500, solves: 412 },
  { name: "RSA Small Exponent", category: "Crypto", difficulty: "Medium", points: 300, solves: 1108 },
  { name: "PCAP Hunter", category: "Forensics", difficulty: "Medium", points: 250, solves: 1654 },
  { name: "SSRF to RCE", category: "Web", difficulty: "Hard", points: 600, solves: 287 },
  { name: "Buffer Overflow Basics", category: "Pwn", difficulty: "Easy", points: 150, solves: 2890 },
  { name: "Stego Lite", category: "Misc", difficulty: "Easy", points: 100, solves: 5102 },
  { name: "Kerberoasting Lab", category: "Network", difficulty: "Medium", points: 350, solves: 942 },
];

const diffColor: Record<string, string> = {
  Easy: "text-success border-success/40",
  Medium: "text-warning border-warning/40",
  Hard: "text-destructive border-destructive/40",
};

function LabsPage() {
  return (
    <SiteLayout>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-end justify-between flex-wrap gap-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-terminal mb-3">$ nmap -p- challenges</p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">CTF Labs</h1>
            <p className="mt-3 text-muted-foreground">
              Real challenges. Server-validated flags. No hand-holding.
            </p>
          </div>
          <Link to="/pricing" className="rounded-lg border border-border bg-card px-5 py-3 hover:border-primary/40 transition-colors">
            <div className="flex items-center gap-2 text-sm">
              <Trophy className="h-4 w-4 text-terminal" />
              <span>View leaderboard →</span>
            </div>
          </Link>
        </div>

        <div className="mt-10 rounded-lg border border-border bg-card overflow-hidden">
          <div className="grid grid-cols-12 gap-4 px-6 py-3 bg-muted/30 text-xs font-mono uppercase tracking-wider text-muted-foreground">
            <div className="col-span-5">Challenge</div>
            <div className="col-span-2">Category</div>
            <div className="col-span-2">Difficulty</div>
            <div className="col-span-1 text-right">Pts</div>
            <div className="col-span-2 text-right">Solves</div>
          </div>
          {challenges.map((c) => (
            <div key={c.name} className="grid grid-cols-12 gap-4 px-6 py-4 border-t border-border/60 hover:bg-muted/20 transition-colors items-center">
              <div className="col-span-5 flex items-center gap-3">
                <Flag className="h-4 w-4 text-terminal shrink-0" />
                <span className="font-medium">{c.name}</span>
              </div>
              <div className="col-span-2"><Badge variant="outline" className="font-mono text-xs">{c.category}</Badge></div>
              <div className="col-span-2"><Badge variant="outline" className={`font-mono text-xs ${diffColor[c.difficulty]}`}>{c.difficulty}</Badge></div>
              <div className="col-span-1 text-right font-mono text-terminal">{c.points}</div>
              <div className="col-span-2 text-right font-mono text-xs text-muted-foreground">{c.solves.toLocaleString()}</div>
            </div>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
