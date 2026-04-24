import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Github, Globe, Linkedin, Twitter, Users, Bug, Shield } from "lucide-react";

const sourovAvatar = "https://mdrafiuzzamansourov.lovable.app/assets/profile-B2ToFRoX.png";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "Team — Cybernetix Avenue" },
      { name: "description", content: "Meet the Cybernetix Avenue team — the researchers, engineers, instructors, and operators building our courses, labs, and tooling." },
      { property: "og:title", content: "Team — Cybernetix Avenue" },
      { property: "og:description", content: "Meet the team building Cybernetix Avenue." },
    ],
  }),
  component: TeamPage,
});

type Member = {
  handle: string;
  name: string;
  role: string;
  focus: string;
  bio: string;
  courses: number;
  labs: number;
  rep: number;
  avatar?: string;
  featured?: boolean;
  links?: {
    github?: string;
    linkedin?: string;
    twitter?: string;
    website?: string;
    bugcrowd?: string;
    hackerone?: string;
  };
};

const team: Member[] = [
  {
    handle: "sowrov",
    name: "Md. Rafiuzzaman Sowrov",
    role: "Founder · Cybersecurity Specialist",
    focus: "Ethical Hacking · Bug Bounty · CTF",
    bio: "Certified Ethical Hacker (CAPT, CRTOM, CCEP, CSCRB, CPPS) and ISO/IEC 42001:2023 Lead Auditor. CS50x & Aspire Leadership Program alumnus. Active bug bounty hunter on HackerOne, Bugcrowd, and YesWeHack — breaking systems to build them stronger.",
    courses: 12,
    labs: 28,
    rep: 12480,
    avatar: sourovAvatar,
    featured: true,
    links: {
      github: "https://github.com/Rafiuzzaman-sourov",
      linkedin: "https://linkedin.com/in/md-rafiuzzaman-sourov-715b78279",
      website: "https://mdrafiuzzamansourov.lovable.app",
      bugcrowd: "https://bugcrowd.com/h/Md_Rafiuzzaman_Sowrov",
      hackerone: "https://hackerone.com/md_rafiuzzaman_sowrov",
    },
  },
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
  {
    handle: "ops_neo",
    name: "Lucas Romano",
    role: "Platform Engineer",
    focus: "Infra · K8s · CI/CD",
    bio: "Keeps the lab infrastructure running. Built our ephemeral container orchestrator.",
    courses: 2,
    labs: 7,
    rep: 4380,
  },
  {
    handle: "sigma.k",
    name: "Hana Park",
    role: "Community & Education Lead",
    focus: "Mentorship · Curriculum",
    bio: "Designs the learning paths and runs our mentor program. Former CS lecturer.",
    courses: 4,
    labs: 6,
    rep: 5210,
  },
];

function TeamPage() {
  return (
    <SiteLayout>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-2xl">
          <p className="font-mono text-xs text-terminal mb-3">$ cat /team/roster.json</p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Our Team</h1>
          <p className="mt-3 text-muted-foreground">
            The people behind Cybernetix Avenue — researchers, engineers, instructors, and operators who design, build, and ship every course, lab, and tool on the platform.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          <Stat label="Team members" value="42" />
          <Stat label="Courses shipped" value="138" />
          <Stat label="Labs published" value="312" />
        </div>

        <h2 className="text-2xl font-bold mt-16 mb-4">Meet the team</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {team.map((a) => (
            <article
              key={a.handle}
              className={`rounded-lg border bg-card p-6 transition-colors ${
                a.featured
                  ? "border-terminal/50 hover:border-terminal md:col-span-2 ring-1 ring-terminal/20"
                  : "border-border hover:border-primary/40"
              }`}
            >
              <div className="flex items-start gap-4">
                {a.avatar ? (
                  <Avatar className="h-9 w-9 shrink-0 border border-terminal/40">
                    <AvatarImage src={a.avatar} alt={a.name} className="object-cover" />
                    <AvatarFallback className="font-mono text-xs">{a.handle.slice(0, 2)}</AvatarFallback>
                  </Avatar>
                ) : (
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md border border-primary/40 bg-primary/10 text-terminal font-mono text-sm">
                    {a.handle.slice(0, 2)}
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-lg font-semibold truncate">{a.name}</h3>
                    <span className="font-mono text-xs text-terminal">@{a.handle}</span>
                    {a.featured && (
                      <Badge className="font-mono text-xs bg-terminal/15 text-terminal border-terminal/40 hover:bg-terminal/20">
                        Founder
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">{a.role}</p>
                  <Badge variant="outline" className="mt-2 font-mono text-xs border-primary/40 text-terminal">
                    {a.focus}
                  </Badge>
                  <p className="mt-3 text-sm text-foreground/80">{a.bio}</p>
                  <div className="mt-4 flex items-center justify-between flex-wrap gap-3">
                    <div className="flex gap-4 text-xs font-mono text-muted-foreground">
                      <span>courses: <span className="text-terminal">{a.courses}</span></span>
                      <span>labs: <span className="text-terminal">{a.labs}</span></span>
                      <span>rep: <span className="text-terminal">{a.rep.toLocaleString()}</span></span>
                    </div>
                    <div className="flex items-center gap-3 text-muted-foreground">
                      {a.links?.github && (
                        <a href={a.links.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                          <Github className="h-4 w-4 hover:text-terminal transition-colors" />
                        </a>
                      )}
                      {a.links?.linkedin && (
                        <a href={a.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                          <Linkedin className="h-4 w-4 hover:text-terminal transition-colors" />
                        </a>
                      )}
                      {a.links?.twitter && (
                        <a href={a.links.twitter} target="_blank" rel="noreferrer" aria-label="Twitter">
                          <Twitter className="h-4 w-4 hover:text-terminal transition-colors" />
                        </a>
                      )}
                      {a.links?.website && (
                        <a href={a.links.website} target="_blank" rel="noreferrer" aria-label="Website">
                          <Globe className="h-4 w-4 hover:text-terminal transition-colors" />
                        </a>
                      )}
                      {a.links?.bugcrowd && (
                        <a href={a.links.bugcrowd} target="_blank" rel="noreferrer" aria-label="Bugcrowd">
                          <Bug className="h-4 w-4 hover:text-terminal transition-colors" />
                        </a>
                      )}
                      {a.links?.hackerone && (
                        <a href={a.links.hackerone} target="_blank" rel="noreferrer" aria-label="HackerOne">
                          <Shield className="h-4 w-4 hover:text-terminal transition-colors" />
                        </a>
                      )}
                      {!a.links && (
                        <>
                          <Github className="h-4 w-4" />
                          <Twitter className="h-4 w-4" />
                          <Globe className="h-4 w-4" />
                        </>
                      )}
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
          <h3 className="mt-4 text-xl font-bold">Join the team</h3>
          <p className="mt-2 text-sm text-muted-foreground max-w-xl mx-auto">
            We're hiring practitioners who ship in the real world — researchers, engineers, and instructors. Pitch what you'd build with us.
          </p>
          <Button asChild className="mt-6 font-mono">
            <Link to="/about">Get in touch →</Link>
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
