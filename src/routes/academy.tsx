import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, GraduationCap, Trophy, Flag, BadgeCheck, Award, BookOpen } from "lucide-react";

export const Route = createFileRoute("/academy")({
  head: () => ({
    meta: [
      { title: "Cybernetix Academy — Learn, Hack, Compete" },
      { name: "description", content: "Courses, CTF labs, leaderboards and certifications for the next generation of cybersecurity practitioners." },
      { property: "og:title", content: "Cybernetix Academy" },
      { property: "og:description", content: "Hands-on cybersecurity learning, CTF challenges, leaderboards and verifiable achievements." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AcademyHome,
});

function AcademyHome() {
  return (
    <SiteLayout>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 pb-20 text-center">
          <Badge variant="outline" className="font-mono border-primary/40 text-terminal mb-6">
            <GraduationCap className="h-3.5 w-3.5 mr-1.5" />
            Cybernetix_Academy
          </Badge>
          <h1 className="text-5xl sm:text-6xl font-bold tracking-tight max-w-3xl mx-auto">
            Master cybersecurity, <span className="text-terminal text-glow">hands-on</span>.
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
            Structured courses, live CTF challenges, a global leaderboard and
            verifiable certifications — all in one academy.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
            <Button size="lg" asChild className="font-mono glow-terminal">
              <Link to="/courses">Browse courses <ArrowRight className="h-4 w-4" /></Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="font-mono">
              <Link to="/labs">Try a CTF</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Card icon={<BookOpen className="h-5 w-5" />} title="Courses" desc="From fundamentals to red & blue team specializations." to="/courses" />
          <Card icon={<Flag className="h-5 w-5" />} title="CTF Labs" desc="Solve real-world challenges across web, crypto, forensics and more." to="/labs" />
          <Card icon={<Trophy className="h-5 w-5" />} title="Leaderboard" desc="Compete globally and climb the ranks." to="/leaderboard" />
          <Card icon={<GraduationCap className="h-5 w-5" />} title="Instructors" desc="Learn from working practitioners and researchers." to="/instructors" />
          <Card icon={<BadgeCheck className="h-5 w-5" />} title="Verify" desc="Verify certificates and credentials issued by Cybernetix." to="/verify" />
          <Card icon={<Award className="h-5 w-5" />} title="Achievements" desc="Badges, milestones and CTF accolades." to="/achievements" />
        </div>
      </section>
    </SiteLayout>
  );
}

function Card({ icon, title, desc, to }: { icon: React.ReactNode; title: string; desc: string; to: string }) {
  return (
    <Link to={to} className="group rounded-lg border border-border bg-card p-6 hover:border-primary/40 hover:glow-terminal transition-all">
      <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-terminal">{icon}</div>
      <h3 className="mt-4 font-semibold group-hover:text-terminal transition-colors">{title}</h3>
      <p className="mt-1.5 text-sm text-muted-foreground">{desc}</p>
    </Link>
  );
}
