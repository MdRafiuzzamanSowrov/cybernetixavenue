import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Github, Globe, Twitter, Users } from "lucide-react";

export const Route = createFileRoute("/authors")({
  head: () => ({
    meta: [
      { title: "Authors — Cybernetix_Avenue" },
      { name: "description", content: "Meet the practitioners behind Cybernetix_Avenue — the researchers, instructors, and engineers writing our courses, labs, and tooling." },
      { property: "og:title", content: "Authors — Cybernetix_Avenue" },
      { property: "og:description", content: "Meet the practitioners writing our courses, labs, and tooling." },
    ],
  }),
  component: AuthorsPage,
});

const authors = [
  {
    handle: "n0ctis",
    name: "Aarav Mehta",
    role: "Lead Offensive Researcher",
    focus: "Web exploitation · AppSec",
    bio: "Ex-red team at a top-3 fintech. Built the OWASP Top 10 deep-dive course and 14 web CTFs.",
    courses: 8,
    labs: 23,
    rep: 9420,
  },
  {
    handle: "byte_witch",
    name: "Sara Lindqvist",
    role: "Reverse Engineering Lead",
    focus: "Malware analysis · RE",
    bio: "Author of the binary exploitation track. Speaker at OffensiveCon and Recon.",
    courses: 5,
    labs: 18,
    rep: 8810,
  },
  {
    handle: "kr1pt0",
    name: "Diego Vargas",
    role: "Cryptography Engineer",
    focus: "Applied crypto · Protocols",
    bio: "PhD in lattice-based cryptography. Maintains the crypto challenge series.",
    courses: 4,
    labs: 12,
    rep: 6240,
  },
  {
    handle: "blue.fox",
    name: "Mei Tanaka",
    role: "Defensive Ops Instructor",
    focus: "Blue team · SIEM · DFIR",
    bio: "Built our mini-SIEM lab and the incident response curriculum. 10y SOC lead.",
    courses: 6,
    labs: 15,
    rep: 7350,
  },
  {
    handle: "r00t_cause",
    name: "Olamide Adebayo",
    role: "Cloud Security Architect",
    focus: "AWS · GCP · Kubernetes",
    bio: "Author of the cloud pentesting path. Co-maintainer of two open-source recon tools.",
    courses: 5,
    labs: 11,
    rep: 6890,
  },
  {
    handle: "h3xa",
    name: "Priya Raghavan",
    role: "Mobile Security Researcher",
    focus: "Android · iOS · Frida",
    bio: "Wrote the mobile exploitation track. Frequent Bugcrowd top-100 researcher.",
    courses: 3,
    labs: 9,
    rep: 5120,
  },
];

function AuthorsPage() {
  return (
    <SiteLayout>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-2xl">
          <p className="font-mono text-xs text-terminal mb-3">$ cat /authors/roster.json</p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Authors</h1>
          <p className="mt-3 text-muted-foreground">
            Practitioners — not influencers. Every course, lab, and tool on Cybernetix_Avenue is written by someone who ships in the field.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          <Stat label="Active authors" value="42" />
          <Stat label="Courses shipped" value="138" />
          <Stat label="Labs published" value="312" />
        </div>

        <h2 className="text-2xl font-bold mt-16 mb-4">Featured roster</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {authors.map((a) => (
            <article
              key={a.handle}
              className="rounded-lg border border-border bg-card p-6 hover:border-primary/40 transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md border border-primary/40 bg-primary/10 text-terminal font-mono text-sm">
                  {a.handle.slice(0, 2)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-lg font-semibold truncate">{a.name}</h3>
                    <span className="font-mono text-xs text-terminal">@{a.handle}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{a.role}</p>
                  <Badge variant="outline" className="mt-2 font-mono text-xs border-primary/40 text-terminal">
                    {a.focus}
                  </Badge>
                  <p className="mt-3 text-sm text-foreground/80">{a.bio}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex gap-4 text-xs font-mono text-muted-foreground">
                      <span>courses: <span className="text-terminal">{a.courses}</span></span>
                      <span>labs: <span className="text-terminal">{a.labs}</span></span>
                      <span>rep: <span className="text-terminal">{a.rep.toLocaleString()}</span></span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Github className="h-4 w-4 hover:text-terminal cursor-pointer transition-colors" />
                      <Twitter className="h-4 w-4 hover:text-terminal cursor-pointer transition-colors" />
                      <Globe className="h-4 w-4 hover:text-terminal cursor-pointer transition-colors" />
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 rounded-lg border border-border bg-card p-8 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-md bg-primary/10 text-terminal">
            <Users className="h-5 w-5" />
          </div>
          <h3 className="mt-4 text-xl font-bold">Write for Cybernetix_Avenue</h3>
          <p className="mt-2 text-sm text-muted-foreground max-w-xl mx-auto">
            We pay authors per published course and lab, plus revenue share on enrolled learners. Pitch a topic you've shipped in the real world.
          </p>
          <Button asChild className="mt-6 font-mono">
            <Link to="/about">Apply as author →</Link>
          </Button>
        </div>
      </section>
    </SiteLayout>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border bg-card p-6">
      <div className="text-3xl font-bold font-mono">{value}</div>
      <div className="text-sm text-muted-foreground">{label}</div>
    </div>
  );
}
