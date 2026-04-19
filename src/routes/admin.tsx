import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ShieldCheck, Users, FileWarning, Activity, Settings2, ScrollText,
  AlertTriangle, CheckCircle2, Clock,
} from "lucide-react";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin Console — Cybernetix_Avenue" },
      { name: "description", content: "Operator control plane for moderating content, triaging bug bounty reports, and managing the Cybernetix_Avenue platform." },
      { property: "og:title", content: "Admin Console — Cybernetix_Avenue" },
      { property: "og:description", content: "Moderation, triage, and platform operations — built for security teams." },
    ],
  }),
  component: AdminPage,
});

const capabilities = [
  { icon: <Users />, title: "User & role management", desc: "Promote, demote, and audit every account. RBAC enforced server-side via has_role()." },
  { icon: <FileWarning />, title: "Report triage queue", desc: "Single inbox for bug bounty submissions — assign severity, status, and payouts." },
  { icon: <ShieldCheck />, title: "Content moderation", desc: "Review courses, challenges, and writeups before they go live to the community." },
  { icon: <Activity />, title: "Platform telemetry", desc: "Live charts for solves, signups, payouts, and engagement health." },
  { icon: <Settings2 />, title: "Service operations", desc: "Approve quote requests, kick off engagements, and manage the marketplace." },
  { icon: <ScrollText />, title: "Audit log", desc: "Tamper-evident record of every privileged action — who, what, when, from where." },
];

const queueDemo = [
  { id: "RPT-2419", title: "Stored XSS in markdown comment renderer", program: "Vault Financial", severity: "High", status: "New", time: "2m ago" },
  { id: "RPT-2418", title: "IDOR on /api/v2/exports/:id", program: "Acme Cloud", severity: "Critical", status: "Triaged", time: "14m ago" },
  { id: "RPT-2417", title: "Open redirect via return_to param", program: "Northwind Health", severity: "Low", status: "New", time: "31m ago" },
  { id: "RPT-2416", title: "SSRF in webhook validator", program: "Stark Industries", severity: "Critical", status: "Accepted", time: "1h ago" },
  { id: "RPT-2415", title: "Race condition in coupon redemption", program: "Acme Cloud", severity: "Medium", status: "Triaged", time: "2h ago" },
];

const sevColor: Record<string, string> = {
  Low: "border-success/40 text-success",
  Medium: "border-warning/40 text-warning",
  High: "border-destructive/40 text-destructive",
  Critical: "border-destructive/60 text-destructive bg-destructive/5",
};

const statusColor: Record<string, string> = {
  New: "border-primary/40 text-terminal",
  Triaged: "border-chart-2/40 text-chart-2",
  Accepted: "border-success/40 text-success",
};

function AdminPage() {
  return (
    <SiteLayout>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between flex-wrap gap-4 mb-2">
          <p className="font-mono text-xs text-terminal">$ sudo ./admin --console</p>
          <Badge variant="outline" className="font-mono text-xs border-warning/40 text-warning">
            <AlertTriangle className="h-3 w-3 mr-1.5" /> staff only
          </Badge>
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Admin console</h1>
        <p className="mt-3 text-muted-foreground max-w-2xl">
          The operator control plane for moderating content, triaging reports, and keeping
          Cybernetix_Avenue secure for everyone. Access requires the{" "}
          <span className="font-mono text-terminal">admin</span> role.
        </p>

        {/* Live ops snapshot */}
        <div className="mt-10 grid gap-4 md:grid-cols-4">
          <Stat icon={<FileWarning />} label="Open reports" value="23" delta="+4 today" tone="warn" />
          <Stat icon={<Clock />} label="Avg triage" value="36h" delta="-2h vs last wk" tone="good" />
          <Stat icon={<CheckCircle2 />} label="Resolved (7d)" value="58" delta="+12%" tone="good" />
          <Stat icon={<Users />} label="New signups (24h)" value="142" delta="+18%" tone="good" />
        </div>

        {/* Capabilities */}
        <h2 className="text-2xl font-bold mt-16 mb-4">Capabilities</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((c) => (
            <div key={c.title} className="rounded-lg border border-border bg-card p-6 hover:border-primary/40 transition-colors">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-terminal [&>svg]:h-5 [&>svg]:w-5">
                {c.icon}
              </div>
              <h3 className="mt-4 font-semibold">{c.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{c.desc}</p>
            </div>
          ))}
        </div>

        {/* Triage queue preview */}
        <h2 className="text-2xl font-bold mt-16 mb-4">Triage queue</h2>
        <p className="text-sm text-muted-foreground mb-4 font-mono">
          # preview — live data appears here once auth is wired
        </p>
        <div className="rounded-lg border border-border bg-card overflow-hidden">
          <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-3 bg-muted/30 text-xs font-mono uppercase tracking-wider text-muted-foreground">
            <div className="col-span-2">ID</div>
            <div className="col-span-5">Title</div>
            <div className="col-span-2">Program</div>
            <div className="col-span-1">Sev</div>
            <div className="col-span-1">Status</div>
            <div className="col-span-1 text-right">Age</div>
          </div>
          {queueDemo.map((r) => (
            <div key={r.id} className="grid grid-cols-12 gap-4 px-6 py-4 border-t border-border/60 hover:bg-muted/20 transition-colors items-center">
              <div className="col-span-2 font-mono text-xs text-muted-foreground">{r.id}</div>
              <div className="col-span-5 font-medium text-sm">{r.title}</div>
              <div className="col-span-2 text-sm text-muted-foreground">{r.program}</div>
              <div className="col-span-1">
                <Badge variant="outline" className={`font-mono text-xs ${sevColor[r.severity]}`}>{r.severity}</Badge>
              </div>
              <div className="col-span-1">
                <Badge variant="outline" className={`font-mono text-xs ${statusColor[r.status]}`}>{r.status}</Badge>
              </div>
              <div className="col-span-1 text-right font-mono text-xs text-muted-foreground">{r.time}</div>
            </div>
          ))}
        </div>

        {/* Security note */}
        <div className="mt-16 rounded-lg border border-border bg-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <ShieldCheck className="h-6 w-6 text-terminal mt-0.5" />
            <div>
              <h3 className="font-semibold">Hardened by default</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Every admin action is rate-limited, logged, and verified server-side via{" "}
                <span className="font-mono text-terminal">has_role(auth.uid(), 'admin')</span>.
                Client-side state is never trusted.
              </p>
            </div>
          </div>
          <Button asChild variant="outline" className="font-mono shrink-0">
            <Link to="/contact">Request admin access →</Link>
          </Button>
        </div>
      </section>
    </SiteLayout>
  );
}

function Stat({
  icon, label, value, delta, tone,
}: { icon: React.ReactNode; label: string; value: string; delta: string; tone: "good" | "warn" }) {
  return (
    <div className="rounded-lg border border-border bg-card p-6">
      <div className="flex items-center justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-terminal [&>svg]:h-5 [&>svg]:w-5">
          {icon}
        </div>
        <span className={`font-mono text-xs ${tone === "good" ? "text-success" : "text-warning"}`}>{delta}</span>
      </div>
      <div className="mt-4 text-3xl font-bold font-mono">{value}</div>
      <div className="text-sm text-muted-foreground">{label}</div>
    </div>
  );
}
