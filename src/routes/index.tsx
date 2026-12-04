import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight, Shield, Terminal, Lock, Zap, Server, Globe, FileSearch,
  ShieldCheck, Cloud, Microscope, Users, BarChart3, Clock, ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SiteLayout } from "@/components/site/SiteLayout";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cybernetix_Avenue — Enterprise Cybersecurity Services" },
      { name: "description", content: "Elite offensive and defensive security services: VAPT, web app pentesting, cloud audits, code review, SOC, and incident response." },
      { property: "og:title", content: "Cybernetix_Avenue — Enterprise Cybersecurity Services" },
      { property: "og:description", content: "Elite offensive and defensive security services for modern enterprises." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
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
              Available for new engagements
            </Badge>
            <h1 className="text-5xl sm:text-7xl font-bold tracking-tight">
              Offensive security.
              <br />
              <span className="text-terminal text-glow">Defensive outcomes.</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
              Enterprise-grade penetration testing, cloud audits, and security
              consulting led by vetted offensive-security practitioners.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
              <Button size="lg" asChild className="font-mono glow-terminal">
                <Link to="/contact">
                  Book a consultation <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="font-mono">
                <Link to="/services">Explore services</Link>
              </Button>
            </div>
            <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-xs text-muted-foreground font-mono">
              <span>$ <span className="text-terminal">500+</span> engagements delivered</span>
              <span>$ <span className="text-terminal">12,000+</span> vulnerabilities reported</span>
              <span>$ <span className="text-terminal">98%</span> client retention</span>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="font-mono text-xs text-terminal mb-3">$ ./services --list</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Security services</h2>
          <p className="mt-3 text-muted-foreground">
            End-to-end offensive and defensive offerings tailored to your risk profile.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <ServiceCard
            icon={<FileSearch className="h-5 w-5" />}
            title="VAPT"
            desc="Comprehensive vulnerability assessment & penetration testing across your infrastructure, networks, and endpoints."
          />
          <ServiceCard
            icon={<Globe className="h-5 w-5" />}
            title="Web Application Pentest"
            desc="Deep manual testing aligned with OWASP ASVS & WSTG. Authentication, business logic, and API security reviewed."
          />
          <ServiceCard
            icon={<Cloud className="h-5 w-5" />}
            title="Cloud Security Audit"
            desc="AWS, GCP, and Azure hardening reviews. IAM analysis, misconfiguration detection, and compliance gap mapping."
          />
          <ServiceCard
            icon={<Microscope className="h-5 w-5" />}
            title="Secure Code Review"
            desc="Manual + SAST-assisted audit of high-risk components. Findings include remediation guidance and secure patterns."
          />
          <ServiceCard
            icon={<Server className="h-5 w-5" />}
            title="SOC & Monitoring"
            desc="24/7 managed detection and response. Custom playbooks, threat hunting, and incident response retainer."
          />
          <ServiceCard
            icon={<ShieldCheck className="h-5 w-5" />}
            title="Incident Response"
            desc="Rapid containment, forensic analysis, and recovery planning when breaches occur. Post-incident hardening included."
          />
        </div>
        <div className="mt-10 text-center">
          <Button variant="outline" asChild className="font-mono">
            <Link to="/services">View all services <ChevronRight className="h-4 w-4" /></Link>
          </Button>
        </div>
      </section>

      {/* METHODOLOGY / PROCESS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="font-mono text-xs text-terminal mb-3">$ ./methodology --describe</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">How we work</h2>
          <p className="mt-3 text-muted-foreground">
            A battle-tested process refined across hundreds of client engagements.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-4">
          <StepCard num="01" title="Scoping" desc="Define assets, threat models, and rules of engagement in a collaborative kickoff." />
          <StepCard num="02" title="Recon & Mapping" desc="Discover attack surface, map dependencies, and identify high-value targets." />
          <StepCard num="03" title="Execution" desc="Controlled offensive testing with real-time client communication and daily standups." />
          <StepCard num="04" title="Reporting" desc="Executive summary + detailed technical findings with verified remediation steps." />
        </div>
      </section>

      {/* TRUST / WHY US */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid gap-8 md:grid-cols-2 items-center">
          <div>
            <p className="font-mono text-xs text-terminal mb-3">$ ./trust --verify</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Why enterprises trust us</h2>
            <p className="mt-4 text-muted-foreground">
              Our practitioners are ranked researchers and former red-team operators.
              Every engagement is led by someone who has broken real-world systems at scale.
            </p>
            <div className="mt-8 space-y-6">
              <TrustItem icon={<Shield className="h-5 w-5" />} title="Practitioner-led" desc="No junior-only teams. Every project includes a senior offensive-security lead." />
              <TrustItem icon={<Lock className="h-5 w-5" />} title="NDA-first" desc="Strict confidentiality, secure data handling, and compliance with your vendor requirements." />
              <TrustItem icon={<Zap className="h-5 w-5" />} title="Fast turnaround" desc="Typical web-app pentest reports in 5–7 business days. Critical findings notified within 24 hours." />
              <TrustItem icon={<BarChart3 className="h-5 w-5" />} title="Remediation support" desc="We don't just find issues — we verify fixes and provide re-testing at no extra cost." />
            </div>
          </div>
          <div className="rounded-2xl border border-border bg-card p-8">
            <div className="font-mono text-xs text-terminal mb-4">$ ./stats --summary</div>
            <div className="grid grid-cols-2 gap-6">
              <Stat value="500+" label="Engagements delivered" />
              <Stat value="12K+" label="Vulnerabilities found" />
              <Stat value="98%" label="Client retention rate" />
              <Stat value="24h" label="Avg. critical response" />
            </div>
            <div className="mt-6 rounded-lg border border-border bg-muted/30 p-4">
              <p className="text-sm text-muted-foreground italic">
                "Cybernetix_Avenue found a critical authentication bypass we had missed
                through two previous audits. Their report was precise and actionable."
              </p>
              <p className="mt-3 text-xs font-mono text-terminal">— CISO, Fortune 500 fintech</p>
            </div>
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="font-mono text-xs text-terminal mb-3">$ ./clients --industries</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Industries we protect</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <IndustryCard title="Financial Services" desc="Banking, fintech, insurance — PCI-DSS, SWIFT CSP, and fraud-resilient architecture." />
          <IndustryCard title="Healthcare" desc="HIPAA-aligned audits, medical device testing, and PHI access control reviews." />
          <IndustryCard title="Technology" desc="SaaS platforms, API security, CI/CD pipeline audits, and supply-chain hardening." />
          <IndustryCard title="Government" desc="FedRAMP, NIST 800-53, and critical infrastructure security assessments." />
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="relative overflow-hidden rounded-2xl border border-primary/30 bg-card p-10 sm:p-16 text-center">
          <div className="absolute inset-0 grid-bg opacity-30" />
          <div className="relative">
            <Terminal className="h-10 w-10 text-terminal mx-auto mb-4" />
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Ready to harden your perimeter?</h2>
            <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
              Book a free 30-minute scoping call. We'll map your attack surface and propose a tailored engagement plan.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
              <Button size="lg" asChild className="font-mono glow-terminal">
                <Link to="/contact">
                  Book consultation <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="font-mono">
                <Link to="/services">Browse services</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

function ServiceCard({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="rounded-lg border border-border bg-card p-6 hover:border-primary/40 transition-colors">
      <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-terminal">
        {icon}
      </div>
      <h3 className="mt-4 font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
    </div>
  );
}

function StepCard({ num, title, desc }: { num: string; title: string; desc: string }) {
  return (
    <div className="rounded-lg border border-border bg-card p-6">
      <span className="font-mono text-xs text-terminal">{num}</span>
      <h3 className="mt-2 font-semibold">{title}</h3>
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

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="text-2xl font-bold font-mono text-terminal">{value}</div>
      <div className="text-xs text-muted-foreground mt-1">{label}</div>
    </div>
  );
}

function IndustryCard({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="rounded-lg border border-border bg-card p-6 hover:border-primary/40 transition-colors">
      <h3 className="font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
    </div>
  );
}
