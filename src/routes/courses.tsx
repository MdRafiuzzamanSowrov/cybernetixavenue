import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, BookOpen } from "lucide-react";

export const Route = createFileRoute("/courses")({
  head: () => ({
    meta: [
      { title: "Courses — Cybernetix_Avenue" },
      { name: "description", content: "Structured cybersecurity courses from beginner fundamentals to advanced red and blue team operations." },
      { property: "og:title", content: "Cybersecurity Courses — Cybernetix_Avenue" },
      { property: "og:description", content: "Web security, network, crypto, forensics, red team, blue team — all in one place." },
    ],
  }),
  component: CoursesPage,
});

const tracks = ["All", "Web", "Network", "Crypto", "Forensics", "Red Team", "Blue Team", "Bug Bounty"];

const courses = [
  { title: "Web Application Security 101", track: "Web", level: "Beginner", lessons: 24, hours: 8, tier: "Free" },
  { title: "OWASP Top 10 — Hands On", track: "Web", level: "Intermediate", lessons: 18, hours: 12, tier: "Pro" },
  { title: "Network Pivoting & Lateral Movement", track: "Red Team", level: "Advanced", lessons: 22, hours: 15, tier: "Elite" },
  { title: "Modern Cryptography Attacks", track: "Crypto", level: "Intermediate", lessons: 20, hours: 14, tier: "Pro" },
  { title: "Memory Forensics with Volatility", track: "Forensics", level: "Intermediate", lessons: 16, hours: 10, tier: "Pro" },
  { title: "SOC Analyst Fundamentals", track: "Blue Team", level: "Beginner", lessons: 28, hours: 18, tier: "Free" },
  { title: "Active Directory Attacks", track: "Red Team", level: "Advanced", lessons: 26, hours: 20, tier: "Elite" },
  { title: "Bug Bounty: Recon to Report", track: "Bug Bounty", level: "Intermediate", lessons: 30, hours: 16, tier: "Pro" },
  { title: "Cloud Security on AWS", track: "Network", level: "Intermediate", lessons: 22, hours: 13, tier: "Pro" },
];

function CoursesPage() {
  return (
    <SiteLayout>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-2xl">
          <p className="font-mono text-xs text-terminal mb-3">$ ls -la /courses</p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Courses</h1>
          <p className="mt-3 text-muted-foreground">
            Battle-tested curriculum authored by working practitioners. Start free, upgrade as you grow.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {tracks.map((t, i) => (
            <button
              key={t}
              className={`px-3 py-1.5 rounded-md text-sm font-mono border transition-colors ${
                i === 0
                  ? "border-primary/50 bg-primary/10 text-terminal"
                  : "border-border text-muted-foreground hover:text-foreground hover:border-primary/30"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((c) => (
            <div key={c.title} className="group rounded-lg border border-border bg-card p-6 hover:border-primary/40 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <Badge variant="outline" className="font-mono text-xs">{c.track}</Badge>
                <TierBadge tier={c.tier} />
              </div>
              <h3 className="text-lg font-semibold leading-tight group-hover:text-terminal transition-colors">
                {c.title}
              </h3>
              <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground font-mono">
                <span className="flex items-center gap-1.5"><BookOpen className="h-3.5 w-3.5" />{c.lessons} lessons</span>
                <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" />{c.hours}h</span>
                <span>{c.level}</span>
              </div>
              <Button variant="ghost" size="sm" asChild className="mt-4 w-full justify-start font-mono text-terminal hover:text-terminal hover:bg-primary/10">
                <Link to="/pricing">./enroll →</Link>
              </Button>
            </div>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}

function TierBadge({ tier }: { tier: string }) {
  const map: Record<string, string> = {
    Free: "border-success/40 text-success",
    Pro: "border-primary/40 text-terminal",
    Elite: "border-warning/40 text-warning",
  };
  return <Badge variant="outline" className={`font-mono text-xs ${map[tier]}`}>{tier}</Badge>;
}
