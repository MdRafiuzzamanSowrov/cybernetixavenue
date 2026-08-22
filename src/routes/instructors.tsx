import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { Github, Globe, Linkedin, Shield, Bug, BookOpen, Flag } from "lucide-react";

export const Route = createFileRoute("/instructors")({
  head: () => ({
    meta: [
      { title: "Instructors — Cybernetix Academy" },
      { name: "description", content: "Meet the practitioners and researchers who author Cybernetix Academy courses, labs and CTF challenges." },
      { property: "og:title", content: "Instructors — Cybernetix Academy" },
      { property: "og:description", content: "Practitioners and researchers behind Cybernetix Academy courses and labs." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: InstructorsPage,
});

type Instructor = {
  handle: string;
  name: string;
  role: string;
  focus: string;
  bio: string;
  courses: number;
  labs: number;
  avatar?: string;
  links?: { github?: string; linkedin?: string; website?: string; bugcrowd?: string; hackerone?: string };
};

const instructors: Instructor[] = [
  {
    handle: "sowrov",
    name: "Md. Rafiuzzaman Sowrov",
    role: "Lead Instructor · Founder",
    focus: "Ethical Hacking · Bug Bounty · CTF",
    bio: "Certified Ethical Hacker (CAPT, CRTOM, CCEP, CSCRB, CPPS) and ISO/IEC 42001:2023 Lead Auditor. Active bug bounty hunter on HackerOne, Bugcrowd and YesWeHack, teaching offensive security through hands-on labs.",
    courses: 12,
    labs: 28,
    avatar: "https://mdrafiuzzamansourov.lovable.app/assets/profile-B2ToFRoX.png",
    links: {
      github: "https://github.com/Rafiuzzaman-sourov",
      linkedin: "https://linkedin.com/in/md-rafiuzzaman-sourov-715b78279",
      website: "https://mdrafiuzzamansourov.lovable.app",
      bugcrowd: "https://bugcrowd.com/h/Md_Rafiuzzaman_Sowrov",
      hackerone: "https://hackerone.com/md_rafiuzzaman_sowrov",
    },
  },
];

function InstructorsPage() {
  return (
    <SiteLayout>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-2xl">
          <p className="font-mono text-xs text-terminal mb-3">$ whoami --instructors</p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Instructors</h1>
          <p className="mt-3 text-muted-foreground">
            Working practitioners and researchers who author Cybernetix Academy courses, labs and CTF challenges.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {instructors.map((i) => {
            const portfolio = i.links?.website ?? i.links?.github ?? i.links?.linkedin;
            return (
              <article
                key={i.handle}
                className="group flex flex-col rounded-lg border border-border bg-card p-4 transition-all hover:border-primary/50"
              >
                <div className="relative aspect-square overflow-hidden rounded-md border border-border bg-muted">
                  {i.avatar ? (
                    <img src={i.avatar} alt={i.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center font-mono text-4xl text-terminal">
                      {i.handle.slice(0, 2).toUpperCase()}
                    </div>
                  )}
                  <span className="absolute right-2 top-2 rounded bg-primary px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-primary-foreground">
                    {i.handle}
                  </span>
                </div>

                <h2 className="mt-4 text-base font-bold">{i.name}</h2>
                <p className="mt-1 font-mono text-xs text-terminal">{i.role}</p>
                <p className="mt-2 text-xs text-muted-foreground">{i.focus}</p>
                <p className="mt-3 line-clamp-4 text-sm text-foreground/75">{i.bio}</p>

                <div className="mt-3 flex items-center gap-4 font-mono text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><BookOpen className="h-3.5 w-3.5" />{i.courses}</span>
                  <span className="flex items-center gap-1"><Flag className="h-3.5 w-3.5" />{i.labs}</span>
                </div>

                <div className="mt-3 flex items-center gap-3 text-muted-foreground">
                  {i.links?.github && <a href={i.links.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github className="h-4 w-4 hover:text-terminal transition-colors" /></a>}
                  {i.links?.linkedin && <a href={i.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin className="h-4 w-4 hover:text-terminal transition-colors" /></a>}
                  {i.links?.bugcrowd && <a href={i.links.bugcrowd} target="_blank" rel="noreferrer" aria-label="Bugcrowd"><Bug className="h-4 w-4 hover:text-terminal transition-colors" /></a>}
                  {i.links?.hackerone && <a href={i.links.hackerone} target="_blank" rel="noreferrer" aria-label="HackerOne"><Shield className="h-4 w-4 hover:text-terminal transition-colors" /></a>}
                  {i.links?.website && <a href={i.links.website} target="_blank" rel="noreferrer" aria-label="Website"><Globe className="h-4 w-4 hover:text-terminal transition-colors" /></a>}
                </div>

                <div className="mt-auto pt-4">
                  {portfolio ? (
                    <Button asChild variant="outline" className="w-full font-mono">
                      <a href={portfolio} target="_blank" rel="noreferrer">See Portfolio</a>
                    </Button>
                  ) : (
                    <Button variant="outline" disabled className="w-full font-mono">See Portfolio</Button>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-16 rounded-lg border border-border bg-card p-8 text-center">
          <h3 className="text-xl font-bold">Teach with Cybernetix</h3>
          <p className="mt-2 text-sm text-muted-foreground max-w-xl mx-auto">
            Are you a practitioner with real-world experience? Author a course or build CTF labs with us.
          </p>
          <Button asChild className="mt-6 font-mono">
            <Link to="/contact">Apply as instructor →</Link>
          </Button>
        </div>
      </section>
    </SiteLayout>
  );
}
