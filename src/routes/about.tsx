import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Target, Heart, Zap } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Cybernetix_Avenue" },
      { name: "description", content: "We're building the unified home for offensive and defensive security — learning, practice, and paid work in one platform." },
      { property: "og:title", content: "About Cybernetix_Avenue" },
      { property: "og:description", content: "One platform for hackers, defenders, instructors, and the companies that hire them." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <SiteLayout>
      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-20">
        <p className="font-mono text-xs text-terminal mb-3">$ whoami</p>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">About Cybernetix_Avenue</h1>
        <p className="mt-6 text-lg text-muted-foreground">
          Security has always been fragmented. You learn on one platform, practice on another,
          hunt bugs on a third, and look for paid work everywhere. We're collapsing the stack.
        </p>
        <p className="mt-4 text-muted-foreground">
          Cybernetix_Avenue unifies four worlds: <span className="text-foreground">structured learning</span>,{" "}
          <span className="text-foreground">hands-on labs</span>,{" "}
          <span className="text-foreground">bug bounty</span>, and{" "}
          <span className="text-foreground">paid security services</span> — so a learner can become a hunter,
          and a hunter can become a hired practitioner, all without leaving the platform.
        </p>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          <Value icon={<Target />} title="Practitioner-first" desc="Curriculum and tooling built by people who actually break things for a living." />
          <Value icon={<Heart />} title="Open by default" desc="Transparent reputation, transparent payouts, transparent triage timelines." />
          <Value icon={<Zap />} title="Build to ship" desc="We optimize for the path from your first lesson to your first bounty." />
        </div>
      </section>
    </SiteLayout>
  );
}

function Value({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="rounded-lg border border-border bg-card p-6">
      <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-terminal [&>svg]:h-5 [&>svg]:w-5">
        {icon}
      </div>
      <h3 className="mt-4 font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
    </div>
  );
}
