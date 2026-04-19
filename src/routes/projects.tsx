import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Github, ExternalLink, GitBranch, Star } from "lucide-react";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Cybernetix_Avenue" },
      { name: "description", content: "Real-world cybersecurity projects: build your own scanners, honeypots, SIEMs, and offensive tooling — guided end-to-end." },
      { property: "og:title", content: "Security Projects — Cybernetix_Avenue" },
      { property: "og:description", content: "Portfolio-worthy security projects with full source, walkthroughs, and deployment guides." },
    ],
  }),
  component: ProjectsPage,
});

const projects = [
  {
    name: "Recon Framework",
    tagline: "Modular subdomain & asset discovery pipeline",
    stack: ["Python", "Go", "Docker"],
    category: "Offensive",
    difficulty: "Intermediate",
    stars: 1240,
    forks: 184,
  },
  {
    name: "Honeypot in a Box",
    tagline: "SSH + HTTP honeypot with attacker telemetry dashboard",
    stack: ["Node.js", "PostgreSQL", "Grafana"],
    category: "Defensive",
    difficulty: "Beginner",
    stars: 890,
    forks: 142,
  },
  {
    name: "Mini SIEM",
    tagline: "Log ingestion, correlation rules, and alert routing",
    stack: ["Rust", "Kafka", "ClickHouse"],
    category: "Defensive",
    difficulty: "Advanced",
    stars: 2104,
    forks: 312,
  },
  {
    name: "C2 Lab",
    tagline: "Educational command-and-control framework — sandboxed only",
    stack: ["Go", "gRPC", "TLS"],
    category: "Red Team",
    difficulty: "Advanced",
    stars: 3408,
    forks: 521,
  },
  {
    name: "JWT Attack Toolkit",
    tagline: "Test-bench for JWT vulnerabilities (alg=none, key confusion, JKU)",
    stack: ["TypeScript", "Express"],
    category: "Web",
    difficulty: "Intermediate",
    stars: 670,
    forks: 88,
  },
  {
    name: "Container Escape Lab",
    tagline: "Hands-on Docker / Kubernetes breakout scenarios",
    stack: ["Kubernetes", "Bash"],
    category: "Cloud",
    difficulty: "Advanced",
    stars: 1580,
    forks: 247,
  },
  {
    name: "Phishing Detector",
    tagline: "ML-powered URL classifier with browser extension",
    stack: ["Python", "TensorFlow", "React"],
    category: "Blue Team",
    difficulty: "Intermediate",
    stars: 940,
    forks: 167,
  },
  {
    name: "Wi-Fi Pwn Box",
    tagline: "Raspberry Pi build for wireless network auditing",
    stack: ["Bash", "Aircrack-ng"],
    category: "Network",
    difficulty: "Beginner",
    stars: 2240,
    forks: 398,
  },
  {
    name: "Smart Contract Auditor",
    tagline: "Static analyzer for Solidity vulnerabilities",
    stack: ["Solidity", "Slither", "Foundry"],
    category: "Web3",
    difficulty: "Advanced",
    stars: 1112,
    forks: 156,
  },
];

const categories = ["All", "Offensive", "Defensive", "Red Team", "Blue Team", "Web", "Cloud", "Network", "Web3"];

const diffColor: Record<string, string> = {
  Beginner: "text-success border-success/40",
  Intermediate: "text-warning border-warning/40",
  Advanced: "text-destructive border-destructive/40",
};

function ProjectsPage() {
  return (
    <SiteLayout>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-2xl">
          <p className="font-mono text-xs text-terminal mb-3">$ git clone /projects</p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Build real projects</h1>
          <p className="mt-3 text-muted-foreground">
            Portfolio-grade security tooling. Full source, step-by-step walkthroughs, and
            deployment guides — not just toy examples.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {categories.map((c, i) => (
            <button
              key={c}
              className={`px-3 py-1.5 rounded-md text-sm font-mono border transition-colors ${
                i === 0
                  ? "border-primary/50 bg-primary/10 text-terminal"
                  : "border-border text-muted-foreground hover:text-foreground hover:border-primary/30"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <article
              key={p.name}
              className="group rounded-lg border border-border bg-card p-6 hover:border-primary/40 transition-colors flex flex-col"
            >
              <div className="flex items-center justify-between mb-3">
                <Badge variant="outline" className="font-mono text-xs">{p.category}</Badge>
                <Badge variant="outline" className={`font-mono text-xs ${diffColor[p.difficulty]}`}>
                  {p.difficulty}
                </Badge>
              </div>

              <h3 className="text-lg font-semibold leading-tight group-hover:text-terminal transition-colors flex items-center gap-2">
                <Github className="h-4 w-4 text-muted-foreground" />
                {p.name}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground flex-1">{p.tagline}</p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.stack.map((s) => (
                  <span
                    key={s}
                    className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-muted/50 text-muted-foreground border border-border/60"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <div className="mt-5 pt-4 border-t border-border/60 flex items-center justify-between text-xs font-mono text-muted-foreground">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1">
                    <Star className="h-3.5 w-3.5" /> {p.stars.toLocaleString()}
                  </span>
                  <span className="flex items-center gap-1">
                    <GitBranch className="h-3.5 w-3.5" /> {p.forks}
                  </span>
                </div>
                <Button variant="ghost" size="sm" asChild className="h-7 text-terminal hover:text-terminal hover:bg-primary/10">
                  <Link to="/pricing">
                    open <ExternalLink className="h-3 w-3" />
                  </Link>
                </Button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 rounded-2xl border border-primary/30 bg-card p-10 text-center relative overflow-hidden">
          <div className="absolute inset-0 grid-bg opacity-30" />
          <div className="relative">
            <h2 className="text-2xl sm:text-3xl font-bold">Got a project idea?</h2>
            <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
              Submit a proposal — top community projects get featured, funded, and turned into
              official guided builds.
            </p>
            <Button asChild className="mt-6 font-mono">
              <Link to="/contact">Submit a project →</Link>
            </Button>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
