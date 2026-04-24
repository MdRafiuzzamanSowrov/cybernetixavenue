import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Shield, Terminal, Bug, Trophy, Briefcase, GraduationCap, Zap, Lock, Linkedin, Youtube, Facebook, Github, Twitter, MessageCircle, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SiteLayout } from "@/components/site/SiteLayout";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cybernetix_Avenue — Learn, Hack, Earn" },
      { name: "description", content: "Hands-on cybersecurity training, CTF labs, bug bounty programs, and on-demand security services — all in one platform." },
      { property: "og:title", content: "Cybernetix_Avenue — Learn, Hack, Earn" },
      { property: "og:description", content: "Hands-on cybersecurity training, CTF labs, bug bounty programs, and on-demand security services." },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <SiteLayout>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="absolute inset-x-0 top-0 h-96 bg-gradient-to-b from-primary/10 to-transparent pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 pb-24 sm:pt-28 sm:pb-32">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="outline" className="font-mono border-primary/40 text-terminal mb-6">
              <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-terminal animate-pulse inline-block" />
              v1.0 — now in early access
            </Badge>
            <h1 className="text-5xl sm:text-7xl font-bold tracking-tight">
              Learn offense.
              <br />
              <span className="text-terminal text-glow">Practice defense.</span>
              <br />
              Get paid.
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
              The all-in-one cybersecurity platform combining hands-on courses,
              CTF labs, bug bounty programs, and elite security services.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
              <Button size="lg" asChild className="font-mono glow-terminal">
                <Link to="/pricing">
                  Start hacking <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="font-mono">
                <Link to="/labs">Browse labs</Link>
              </Button>
            </div>
            <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-xs text-muted-foreground font-mono">
              <span>$ <span className="text-terminal">12,400+</span> active hackers</span>
              <span>$ <span className="text-terminal">340</span> CTF challenges</span>
              <span>$ <span className="text-terminal">$2.1M</span> in bounties paid</span>
            </div>
          </div>
        </div>
      </section>

      {/* PILLARS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Pillar icon={<GraduationCap className="h-5 w-5" />} title="Learn" desc="Beginner → advanced tracks across web, network, crypto, red & blue team." />
          <Pillar icon={<Trophy className="h-5 w-5" />} title="Compete" desc="Solve CTF challenges, climb the leaderboard, earn writeup access." />
          <Pillar icon={<Bug className="h-5 w-5" />} title="Hunt" desc="Submit bug bounty reports against real company programs." />
          <Pillar icon={<Briefcase className="h-5 w-5" />} title="Hire" desc="On-demand VAPT, cloud audits, and pentests from elite practitioners." />
        </div>
      </section>

      {/* PERSONAS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">One platform. Four roles.</h2>
          <p className="mt-3 text-muted-foreground">
            Whether you're learning, teaching, hunting, or hiring — there's a path for you.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <PersonaCard prompt="student@cybernetix_avenue:~$" title="Student" desc="Master security from zero. Track progress, earn certificates, join the leaderboard." />
          <PersonaCard prompt="instructor@cybernetix_avenue:~$" title="Instructor" desc="Author courses and challenges. Reach a global audience of motivated learners." />
          <PersonaCard prompt="researcher@cybernetix_avenue:~$" title="Researcher" desc="Hunt bugs across public & private programs. Build reputation. Get paid fast." />
          <PersonaCard prompt="client@cybernetix_avenue:~$" title="Company" desc="Run bug bounty programs and book vetted pentesters on demand." />
        </div>
      </section>

      {/* TERMINAL DEMO */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="rounded-lg border border-border bg-card overflow-hidden shadow-2xl">
          <div className="flex items-center gap-2 border-b border-border bg-muted/30 px-4 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-destructive/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-warning/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-success/70" />
            <span className="ml-3 font-mono text-xs text-muted-foreground">~/ctf/web/sql-injection-101</span>
          </div>
          <div className="p-6 font-mono text-sm space-y-2">
            <Line prompt="$" cmd="curl https://target.lab/login -d 'user=admin'\\''--'" />
            <Line out="HTTP/1.1 302 Found" />
            <Line out="Set-Cookie: session=eyJ1c2VyIjoiYWRtaW4ifQ" />
            <Line prompt="$" cmd='cybernetix_avenue submit-flag "flag{auth_bypass_classic}"' />
            <Line out="✓ Correct! +250 points" highlight />
            <Line out="✓ Writeup unlocked. Rank: #142 → #128" highlight />
            <div className="flex items-center gap-1 pt-2">
              <span className="text-terminal">$</span>
              <span className="h-4 w-2 bg-terminal animate-pulse" />
            </div>
          </div>
        </div>
      </section>

      {/* TRUST / SECURITY */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid gap-6 md:grid-cols-3">
          <TrustItem icon={<Shield className="h-5 w-5" />} title="Isolated by design" desc="All challenges sandboxed. EULA-gated downloads. No accidental exposure." />
          <TrustItem icon={<Lock className="h-5 w-5" />} title="Zero-trust auth" desc="HIBP-checked passwords, RBAC, server-side flag validation." />
          <TrustItem icon={<Zap className="h-5 w-5" />} title="Audit logged" desc="Every privileged action recorded. Full transparency for clients." />
        </div>
      </section>

      {/* COMMUNITY */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <p className="font-mono text-xs text-terminal mb-3">$ ./join --community</p>
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-primary/10 text-terminal mb-4">
            <Users className="h-5 w-5" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Join the community</h2>
          <p className="mt-3 text-muted-foreground">
            Connect with hackers, defenders, and learners across the platforms where we hang out.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <CommunityCard
            icon={<Linkedin className="h-5 w-5" />}
            name="LinkedIn"
            handle="/company/cybernetix-avenue"
            desc="Company updates, hiring, and industry posts."
            href="https://linkedin.com"
          />
          <CommunityCard
            icon={<Youtube className="h-5 w-5" />}
            name="YouTube"
            handle="@CybernetixAvenue"
            desc="Walkthroughs, tutorials, and live CTF streams."
            href="https://youtube.com"
          />
          <CommunityCard
            icon={<Facebook className="h-5 w-5" />}
            name="Facebook"
            handle="/CybernetixAvenue"
            desc="Community discussions, events, and announcements."
            href="https://facebook.com"
          />
          <CommunityCard
            icon={<MessageCircle className="h-5 w-5" />}
            name="Discord"
            handle="discord.gg/cybernetix"
            desc="Real-time chat with the team and other learners."
            href="https://discord.com"
          />
          <CommunityCard
            icon={<Github className="h-5 w-5" />}
            name="GitHub"
            handle="@cybernetix-avenue"
            desc="Open-source tools, labs, and writeups."
            href="https://github.com"
          />
          <CommunityCard
            icon={<Twitter className="h-5 w-5" />}
            name="Twitter / X"
            handle="@CybernetixAve"
            desc="Threat intel drops, news, and quick takes."
            href="https://twitter.com"
          />
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">

        <div className="relative overflow-hidden rounded-2xl border border-primary/30 bg-card p-10 sm:p-16 text-center">
          <div className="absolute inset-0 grid-bg opacity-30" />
          <div className="relative">
            <Terminal className="h-10 w-10 text-terminal mx-auto mb-4" />
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Your shell awaits.</h2>
            <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
              Join thousands of hackers, defenders, and researchers leveling up daily.
            </p>
            <Button size="lg" asChild className="mt-8 font-mono glow-terminal">
              <Link to="/pricing">
                ./start.sh <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

function Pillar({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="rounded-lg border border-border bg-card p-6 hover:border-primary/40 transition-colors">
      <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-terminal">
        {icon}
      </div>
      <h3 className="mt-4 font-semibold">{title}</h3>
      <p className="mt-1.5 text-sm text-muted-foreground">{desc}</p>
    </div>
  );
}

function PersonaCard({ prompt, title, desc }: { prompt: string; title: string; desc: string }) {
  return (
    <div className="rounded-lg border border-border bg-card p-6 hover:border-primary/40 hover:glow-terminal transition-all">
      <div className="font-mono text-xs text-terminal mb-3">{prompt}</div>
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
    </div>
  );
}

function TrustItem({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="flex gap-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-terminal">
        {icon}
      </div>
      <div>
        <h3 className="font-semibold">{title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
      </div>
    </div>
  );
}

function Line({ prompt, cmd, out, highlight }: { prompt?: string; cmd?: string; out?: string; highlight?: boolean }) {
  if (cmd) {
    return (
      <div className="flex gap-2">
        <span className="text-terminal">{prompt}</span>
        <span className="text-foreground">{cmd}</span>
      </div>
    );
  }
  return <div className={highlight ? "text-terminal" : "text-muted-foreground"}>{out}</div>;
}

function CommunityCard({ icon, name, handle, desc, href }: { icon: React.ReactNode; name: string; handle: string; desc: string; href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group flex flex-col rounded-lg border border-border bg-card p-6 hover:border-primary/40 hover:glow-terminal transition-all"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-terminal group-hover:scale-110 transition-transform">
          {icon}
        </div>
        <div>
          <h3 className="font-semibold leading-tight">{name}</h3>
          <p className="font-mono text-xs text-terminal/80">{handle}</p>
        </div>
      </div>
      <p className="mt-4 text-sm text-muted-foreground">{desc}</p>
      <div className="mt-4 inline-flex items-center gap-1 text-xs font-mono text-terminal opacity-0 group-hover:opacity-100 transition-opacity">
        Visit <ArrowRight className="h-3 w-3" />
      </div>
    </a>
  );
}
