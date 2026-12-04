import { useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, BookOpen, ChevronDown, ChevronUp, ListTree, CheckCircle2 } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export const Route = createFileRoute("/courses")({
  head: () => ({
    meta: [
      { title: "Courses — Cybernetix_Avenue" },
      { name: "description", content: "Structured cybersecurity courses from beginner fundamentals to advanced red and blue team operations." },
      { property: "og:title", content: "Cybersecurity Courses — Cybernetix_Avenue" },
      { property: "og:description", content: "Web security, network, crypto, forensics, red team, blue team — all in one place." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: CoursesPage,
});

const tracks = ["All", "Web", "Network", "Crypto", "Forensics", "Red Team", "Blue Team", "Bug Bounty"];

interface Course {
  title: string;
  track: string;
  level: string;
  lessons: number;
  hours: number;
  modules: string[];
}

const courses: Course[] = [
  {
    title: "Web Application Security 101", track: "Web", level: "Beginner", lessons: 24, hours: 8,
    modules: [
      "HTTP Fundamentals & Request Lifecycle",
      "OWASP Top 10 Overview",
      "SQL Injection Basics",
      "Cross-Site Scripting (XSS)",
      "Authentication & Session Flaws",
      "Capstone: Hacking Your First Lab App",
    ],
  },
  {
    title: "OWASP Top 10 — Hands On", track: "Web", level: "Intermediate", lessons: 18, hours: 12,
    modules: [
      "Broken Access Control Deep Dive",
      "Cryptographic Failures",
      "Injection Attacks at Scale",
      "Insecure Design Patterns",
      "SSRF & Server-Side Attacks",
      "Final Assessment: Full App Pentest",
    ],
  },
  {
    title: "Network Pivoting & Lateral Movement", track: "Red Team", level: "Advanced", lessons: 22, hours: 15,
    modules: [
      "Tunneling with Chisel & Ligolo",
      "SOCKS Proxies & Port Forwarding",
      "BloodHound Path Analysis",
      "Kerberoasting & AS-REP Roasting",
      "Pass-the-Hash / Pass-the-Ticket",
      "Multi-Hop Enterprise Simulation",
    ],
  },
  {
    title: "Modern Cryptography Attacks", track: "Crypto", level: "Intermediate", lessons: 20, hours: 14,
    modules: [
      "Block Cipher Modes & Padding Oracles",
      "RSA Implementation Flaws",
      "Hash Length Extension Attacks",
      "ECC & Curve Misuse",
      "Breaking Real-World TLS Configs",
      "CTF Crypto Masterclass",
    ],
  },
  {
    title: "Memory Forensics with Volatility", track: "Forensics", level: "Intermediate", lessons: 16, hours: 10,
    modules: [
      "Memory Acquisition & Imaging",
      "Volatility 3 Plugin Mastery",
      "Process & Network Artifact Analysis",
      "Malware Detection in Memory",
      "Registry & Credential Extraction",
      "Incident Case Study: Full Investigation",
    ],
  },
  {
    title: "SOC Analyst Fundamentals", track: "Blue Team", level: "Beginner", lessons: 28, hours: 18,
    modules: [
      "SOC Roles & the Incident Lifecycle",
      "SIEM Fundamentals (Splunk/ELK)",
      "Log Analysis & Detection Rules",
      "Phishing Triage & Email Analysis",
      "Network Traffic Analysis with Wireshark",
      "Capstone: Investigate a Live Alert Queue",
    ],
  },
  {
    title: "Active Directory Attacks", track: "Red Team", level: "Advanced", lessons: 26, hours: 20,
    modules: [
      "AD Architecture & Attack Surface",
      "Initial Foothold & Enumeration",
      "Privilege Escalation Paths",
      "Delegation & Trust Abuse",
      "Persistence & Domain Dominance",
      "Full AD Range: Assume Breach",
    ],
  },
  {
    title: "Bug Bounty: Recon to Report", track: "Bug Bounty", level: "Intermediate", lessons: 30, hours: 16,
    modules: [
      "Asset Discovery & Subdomain Enumeration",
      "Content Discovery & Fuzzing",
      "High-Value Vulnerability Classes",
      "Automation & Custom Tooling",
      "Writing Reports That Pay",
      "Live Program Walkthroughs",
    ],
  },
  {
    title: "Cloud Security on AWS", track: "Network", level: "Intermediate", lessons: 22, hours: 13,
    modules: [
      "IAM Deep Dive & Misconfigurations",
      "S3 & Storage Exposure",
      "EC2, Lambda & Metadata Attacks",
      "CloudTrail Logging & Detection",
      "Privilege Escalation in AWS",
      "Capstone: Attack & Defend a Cloud Lab",
    ],
  },
];

function CoursesPage() {
  return (
    <SiteLayout>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-2xl">
          <p className="font-mono text-xs text-terminal mb-3">$ ls -la /courses</p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Courses</h1>
          <p className="mt-3 text-muted-foreground">
            Battle-tested curriculum authored by working practitioners. Every course is 100% free — just enroll and start learning.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {tracks.map((t, i) => (
            <button
              key={t}
              className={`px-3 py-1.5 rounded-md text-sm font-mono border transition-colors ${
                i === 0
                  ? "border-primary/50 bg-primary/10 text-terminal"
                  : "border-border text-muted-foreground hover:text-foreground hover:border-primary/30"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((c) => (
            <CourseCard key={c.title} course={c} />
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}

function CourseCard({ course: c }: { course: Course }) {
  const [open, setOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  const enroll = async () => {
    if (!user) {
      navigate({ to: "/auth" });
      return;
    }
    setBusy(true);
    const { error } = await supabase.from("course_enrollments").upsert(
      {
        user_id: user.id,
        course_title: c.title,
        track: c.track,
        level: c.level,
        lessons: c.lessons,
        hours: c.hours,
      },
      { onConflict: "user_id,course_title" },
    );
    setBusy(false);
    if (error) {
      toast.error("Enrollment failed", { description: error.message });
      return;
    }
    setDialogOpen(true);
  };

  return (
    <div className="group rounded-lg border border-border bg-card p-6 hover:border-primary/40 transition-colors">
      <div className="flex items-center justify-between mb-3">
        <Badge variant="outline" className="font-mono text-xs">{c.track}</Badge>
        <Badge variant="outline" className="font-mono text-xs border-success/40 text-success">Free</Badge>
      </div>
      <h3 className="text-lg font-semibold leading-tight group-hover:text-terminal transition-colors">
        {c.title}
      </h3>
      <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground font-mono">
        <span className="flex items-center gap-1.5"><BookOpen className="h-3.5 w-3.5" />{c.lessons} lessons</span>
        <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" />{c.hours}h</span>
        <span>{c.level}</span>
      </div>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="mt-4 flex w-full items-center justify-between rounded-md border border-border bg-muted/30 px-3 py-2 text-xs font-mono text-muted-foreground hover:text-foreground hover:border-primary/30 transition-colors"
        aria-expanded={open}
      >
        <span className="flex items-center gap-1.5">
          <ListTree className="h-3.5 w-3.5" />
          {c.modules.length} modules
        </span>
        {open ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
      </button>

      {open && (
        <ol className="mt-2 space-y-1.5 rounded-md border border-border bg-muted/20 p-3">
          {c.modules.map((m, i) => (
            <li key={m} className="flex items-start gap-2 text-xs text-muted-foreground">
              <span className="font-mono text-terminal shrink-0">{String(i + 1).padStart(2, "0")}.</span>
              <span>{m}</span>
            </li>
          ))}
        </ol>
      )}

      <Button
        variant="ghost"
        size="sm"
        onClick={enroll}
        disabled={busy}
        className="mt-4 w-full justify-start font-mono text-terminal hover:text-terminal hover:bg-primary/10"
      >
        {busy ? "./enrolling…" : "./enroll →"}
      </Button>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-terminal" />
              Thanks for your enrollment!
            </DialogTitle>
            <DialogDescription>
              You are enrolled in <span className="text-foreground font-medium">{c.title}</span>. Go to your profile for
              more instructions and to start the modules.
            </DialogDescription>
          </DialogHeader>
          <div className="flex gap-2 justify-end">
            <Button variant="outline" onClick={() => setDialogOpen(false)} className="font-mono">
              Keep browsing
            </Button>
            <Button asChild className="font-mono">
              <Link to="/dashboard">Go to profile →</Link>
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
