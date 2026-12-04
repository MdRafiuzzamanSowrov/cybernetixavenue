import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { BadgeCheck, ShieldAlert, Loader2, Search } from "lucide-react";

export const Route = createFileRoute("/verify")({
  head: () => ({
    meta: [
      { title: "Verify Credential — Cybernetix Academy" },
      { name: "description", content: "Verify the authenticity of a Cybernetix Academy certificate or credential." },
      { property: "og:title", content: "Verify Credential — Cybernetix Academy" },
      { property: "og:description", content: "Look up and verify any credential issued by Cybernetix Academy." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: VerifyPage,
});

type Credential = {
  id: string;
  holder: string;
  course: string;
  track: string;
  level: string;
  issuedAt: string;
  expiresAt?: string;
  status: "valid" | "revoked" | "expired";
  grade: string;
};

// Demo credential registry — replace with backend lookup later.
const REGISTRY: Record<string, Credential> = {
  "CNX-2026-0001": {
    id: "CNX-2026-0001",
    holder: "Arif Hossain",
    course: "Web Application Security 101",
    track: "Web",
    level: "Beginner",
    issuedAt: "2026-02-14",
    status: "valid",
    grade: "A",
  },
  "CNX-2026-0042": {
    id: "CNX-2026-0042",
    holder: "Nadia Rahman",
    course: "Active Directory Attacks",
    track: "Red Team",
    level: "Advanced",
    issuedAt: "2026-04-02",
    expiresAt: "2029-04-02",
    status: "valid",
    grade: "A+",
  },
  "CNX-2025-0777": {
    id: "CNX-2025-0777",
    holder: "Sajid Karim",
    course: "SOC Analyst Fundamentals",
    track: "Blue Team",
    level: "Beginner",
    issuedAt: "2025-09-10",
    status: "revoked",
    grade: "B",
  },
};

type Result =
  | { state: "idle" }
  | { state: "loading" }
  | { state: "found"; credential: Credential }
  | { state: "not_found"; query: string };

function VerifyPage() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<Result>({ state: "idle" });

  const onVerify = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim().toUpperCase();
    if (!q) return;
    setResult({ state: "loading" });
    setTimeout(() => {
      const cred = REGISTRY[q];
      setResult(cred ? { state: "found", credential: cred } : { state: "not_found", query: q });
    }, 500);
  };

  return (
    <SiteLayout>
      <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16">
        <p className="font-mono text-xs text-terminal mb-3">$ verify --credential</p>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Verify a Credential</h1>
        <p className="mt-3 text-muted-foreground">
          Enter a Cybernetix credential ID to verify its authenticity, holder and status.
          Try{" "}
          <button
            type="button"
            onClick={() => setQuery("CNX-2026-0042")}
            className="font-mono text-terminal hover:underline"
          >
            CNX-2026-0042
          </button>
          .
        </p>

        <form onSubmit={onVerify} className="mt-8 flex flex-col sm:flex-row gap-3">
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. CNX-2026-0001"
            className="font-mono"
            aria-label="Credential ID"
          />
          <Button type="submit" className="font-mono" disabled={result.state === "loading"}>
            {result.state === "loading" ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Search className="h-4 w-4" />
            )}
            Verify
          </Button>
        </form>

        <div className="mt-8">
          {result.state === "found" && <CredentialCard credential={result.credential} />}
          {result.state === "not_found" && (
            <div className="rounded-lg border border-destructive/40 bg-destructive/5 p-6">
              <div className="flex items-center gap-2 text-destructive">
                <ShieldAlert className="h-5 w-5" />
                <h3 className="font-semibold">No credential found</h3>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">
                We could not find a credential matching{" "}
                <span className="font-mono text-foreground">{result.query}</span>. Check the ID
                and try again.
              </p>
            </div>
          )}
        </div>
      </section>
    </SiteLayout>
  );
}

function CredentialCard({ credential }: { credential: Credential }) {
  const statusStyle =
    credential.status === "valid"
      ? "border-success/40 text-success"
      : credential.status === "expired"
      ? "border-warning/40 text-warning"
      : "border-destructive/40 text-destructive";

  return (
    <div className="rounded-lg border border-border bg-card p-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div
            className={`flex h-10 w-10 items-center justify-center rounded-md ${
              credential.status === "valid"
                ? "bg-success/10 text-success"
                : "bg-destructive/10 text-destructive"
            }`}
          >
            {credential.status === "valid" ? (
              <BadgeCheck className="h-5 w-5" />
            ) : (
              <ShieldAlert className="h-5 w-5" />
            )}
          </div>
          <div>
            <h3 className="font-semibold">
              {credential.status === "valid" ? "Credential verified" : "Credential is not valid"}
            </h3>
            <p className="text-xs text-muted-foreground font-mono">{credential.id}</p>
          </div>
        </div>
        <Badge variant="outline" className={`font-mono text-xs uppercase ${statusStyle}`}>
          {credential.status}
        </Badge>
      </div>

      <dl className="mt-6 grid gap-4 sm:grid-cols-2 text-sm">
        <Field label="Holder" value={credential.holder} />
        <Field label="Course" value={credential.course} />
        <Field label="Track" value={credential.track} />
        <Field label="Level" value={credential.level} />
        <Field label="Grade" value={credential.grade} />
        <Field label="Issued" value={credential.issuedAt} />
        {credential.expiresAt && <Field label="Expires" value={credential.expiresAt} />}
      </dl>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-wider text-muted-foreground">{label}</dt>
      <dd className="mt-1 font-mono text-foreground">{value}</dd>
    </div>
  );
}
