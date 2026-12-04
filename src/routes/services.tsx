import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { ShieldCheck, Cloud, GraduationCap, Microscope, FileSearch, Users } from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Security Services — Cybernetix_Avenue" },
      { name: "description", content: "VAPT, web pentesting, cloud security audits, and security consulting from elite practitioners." },
      { property: "og:title", content: "Security Services — Cybernetix_Avenue" },
      { property: "og:description", content: "On-demand offensive security services backed by vetted professionals." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ServicesPage,
});

const services = [
  { icon: <FileSearch />, title: "VAPT", desc: "Comprehensive vulnerability assessment & penetration testing across your stack.", from: "$4,500" },
  { icon: <ShieldCheck />, title: "Web App Pentest", desc: "Deep manual testing aligned with OWASP ASVS. Fixes verified.", from: "$3,200" },
  { icon: <Cloud />, title: "Cloud Audit", desc: "AWS / GCP / Azure hardening review and IAM analysis.", from: "$5,000" },
  { icon: <Microscope />, title: "Code Review", desc: "Manual + SAST code audit for high-risk components.", from: "$2,800" },
  { icon: <GraduationCap />, title: "Corporate Training", desc: "Custom curricula for engineering teams. Live or recorded.", from: "$6,000" },
  { icon: <Users />, title: "Consulting", desc: "Fractional CISO, threat modeling, SOC playbooks.", from: "$300/hr" },
];

function ServicesPage() {
  return (
    <SiteLayout>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-2xl">
          <p className="font-mono text-xs text-terminal mb-3">$ ./services --list</p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Security services</h1>
          <p className="mt-3 text-muted-foreground">
            Every engagement led by a top-ranked practitioner from our researcher network.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="rounded-lg border border-border bg-card p-6 hover:border-primary/40 transition-colors">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-terminal [&>svg]:h-5 [&>svg]:w-5">
                {s.icon}
              </div>
              <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
              <div className="mt-6 flex items-center justify-between">
                <span className="text-xs text-muted-foreground font-mono">from <span className="text-terminal">{s.from}</span></span>
                <Button variant="outline" size="sm" asChild>
                  <Link to="/pricing">Request quote →</Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
