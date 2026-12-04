import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { Github, Globe, Linkedin, Twitter, Users, Bug, Shield } from "lucide-react";

const sourovAvatar = "https://mdrafiuzzamansourov.lovable.app/assets/profile-B2ToFRoX.png";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "Team — Cybernetix Avenue" },
      { name: "description", content: "Meet the Cybernetix Avenue team — the researchers, engineers, instructors, and operators building our courses, labs, and tooling." },
      { property: "og:title", content: "Team — Cybernetix Avenue" },
      { property: "og:description", content: "Meet the team building Cybernetix Avenue." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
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
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((a) => {
            const portfolioUrl = a.links?.website ?? a.links?.github ?? a.links?.linkedin;
            return (
              <article
                key={a.handle}
                className="group relative flex flex-col rounded-lg border border-terminal/30 bg-card p-4 transition-all hover:border-terminal hover:shadow-[0_0_24px_-6px_var(--terminal-glow)]"
              >
                <div className="relative aspect-square overflow-hidden rounded-md border border-terminal/40 bg-muted">
                  {a.avatar ? (
                    <img
                      src={a.avatar}
                      alt={a.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center font-mono text-4xl text-terminal">
                      {a.handle.slice(0, 2).toUpperCase()}
                    </div>
                  )}
                  <span className="absolute right-2 top-2 rounded bg-terminal px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-primary-foreground shadow">
                    {a.handle}
                  </span>
                </div>

                <h3 className="mt-4 text-base font-bold text-terminal">{a.name}</h3>
                <p className="mt-1 font-mono text-xs text-terminal/80">{a.role}</p>
                <p className="mt-3 line-clamp-3 text-sm text-foreground/75">{a.bio}</p>

                <div className="mt-3 flex items-center gap-3 text-muted-foreground">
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
                  {a.links?.website && (
                    <a href={a.links.website} target="_blank" rel="noreferrer" aria-label="Website">
                      <Globe className="h-4 w-4 hover:text-terminal transition-colors" />
                    </a>
                  )}
                </div>

                <div className="mt-auto pt-4">
                  {portfolioUrl ? (
                    <Button
                      asChild
                      variant="outline"
                      className="w-full border-terminal/50 font-mono text-terminal hover:bg-terminal/10 hover:text-terminal"
                    >
                      <a href={portfolioUrl} target="_blank" rel="noreferrer">
                        See Portfolio
                      </a>
                    </Button>
                  ) : (
                    <Button
                      variant="outline"
                      disabled
                      className="w-full border-border font-mono text-muted-foreground"
                    >
                      See Portfolio
                    </Button>
                  )}
                </div>
              </article>
            );
          })}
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
