import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bug, DollarSign, Shield } from "lucide-react";

export const Route = createFileRoute("/bounty")({
  head: () => ({
    meta: [
      { title: "Bug Bounty Programs — Cybernetix_Avenue" },
      { name: "description", content: "Submit vulnerability reports against real company programs. Build reputation. Get paid." },
      { property: "og:title", content: "Bug Bounty Programs — Cybernetix_Avenue" },
      { property: "og:description", content: "Public and private bug bounty programs with transparent triage and fast payouts." },
    ],
  }),
  component: BountyPage,
});

const programs = [
  { name: "Vault Financial", scope: "*.vault.example.com", min: 250, max: 15000, type: "Public" },
  { name: "Northwind Health", scope: "Web + Mobile", min: 500, max: 25000, type: "Public" },
  { name: "Acme Cloud", scope: "API endpoints", min: 100, max: 8000, type: "Public" },
  { name: "Stark Industries", scope: "Hardware + IoT", min: 1000, max: 50000, type: "Private" },
  { name: "Wayne Logistics", scope: "Internal portal", min: 750, max: 20000, type: "Private" },
];

function BountyPage() {
  return (
    <SiteLayout>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-2xl">
          <p className="font-mono text-xs text-terminal mb-3">$ cat /bounty/programs.json</p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Bug Bounty</h1>
          <p className="mt-3 text-muted-foreground">
            Submit reports. Earn reputation. Unlock private programs as you climb.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          <Stat icon={<Bug />} label="Active programs" value="48" />
          <Stat icon={<DollarSign />} label="Paid this month" value="$184k" />
          <Stat icon={<Shield />} label="Avg triage time" value="36h" />
        </div>

        <h2 className="text-2xl font-bold mt-16 mb-4">Active programs</h2>
        <div className="grid gap-4">
          {programs.map((p) => (
            <div key={p.name} className="rounded-lg border border-border bg-card p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-primary/40 transition-colors">
              <div>
                <div className="flex items-center gap-3">
                  <h3 className="text-lg font-semibold">{p.name}</h3>
                  <Badge variant="outline" className={`font-mono text-xs ${p.type === "Private" ? "border-warning/40 text-warning" : "border-primary/40 text-terminal"}`}>
                    {p.type}
                  </Badge>
                </div>
                <p className="mt-1 text-sm text-muted-foreground font-mono">scope: {p.scope}</p>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-right">
                  <div className="text-xs text-muted-foreground font-mono">payout</div>
                  <div className="font-mono text-terminal">${p.min}–${p.max.toLocaleString()}</div>
                </div>
                <Button variant="outline" size="sm" asChild>
                  <Link to="/pricing">View →</Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border bg-card p-6">
      <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-terminal [&>svg]:h-5 [&>svg]:w-5">
        {icon}
      </div>
      <div className="mt-4 text-3xl font-bold font-mono">{value}</div>
      <div className="text-sm text-muted-foreground">{label}</div>
    </div>
  );
}
