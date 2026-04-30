import { createFileRoute, Link } from "@tanstack/react-router";
import { Github } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Search, Wifi, Bug, Lock, Network, Eye, Database, Terminal as TerminalIcon,
  Cpu, ShieldAlert, Wrench, Radio,
} from "lucide-react";

export const Route = createFileRoute("/tools")({
  head: () => ({
    meta: [
      { title: "Tools — Cybernetix_Avenue" },
      { name: "description", content: "Curated arsenal of offensive and defensive cybersecurity tools — recon, exploitation, forensics, and more." },
      { property: "og:title", content: "Security Tools Arsenal — Cybernetix_Avenue" },
      { property: "og:description", content: "Hand-picked tools for every stage of the kill chain, with usage guides and lab integrations." },
    ],
  }),
  component: ToolsPage,
});

const categories = ["All", "Recon", "Exploitation", "Web", "Network", "Wireless", "Forensics", "Cracking", "Defensive"];

const tools = [
  { name: "nmap", category: "Recon", desc: "Industry-standard network scanner & service enumeration.", icon: <Network />, license: "Open source", platform: "Cross-platform", repo: "https://github.com/nmap/nmap" },
  { name: "Burp Suite", category: "Web", desc: "Intercepting proxy for web app testing & vuln discovery.", icon: <Bug />, license: "Freemium", platform: "Cross-platform", repo: "https://github.com/PortSwigger" },
  { name: "Metasploit", category: "Exploitation", desc: "Modular exploitation framework with 2000+ payloads.", icon: <ShieldAlert />, license: "Open source", platform: "Linux / macOS", repo: "https://github.com/rapid7/metasploit-framework" },
  { name: "Wireshark", category: "Network", desc: "Deep packet inspection & protocol analysis.", icon: <Eye />, license: "Open source", platform: "Cross-platform", repo: "https://github.com/wireshark/wireshark" },
  { name: "ffuf", category: "Recon", desc: "Lightning-fast web fuzzer for content & param discovery.", icon: <Search />, license: "Open source", platform: "Cross-platform", repo: "https://github.com/ffuf/ffuf" },
  { name: "Hashcat", category: "Cracking", desc: "GPU-accelerated password recovery for 300+ hash types.", icon: <Cpu />, license: "Open source", platform: "Cross-platform", repo: "https://github.com/hashcat/hashcat" },
  { name: "John the Ripper", category: "Cracking", desc: "Versatile password cracker with smart wordlist mutation.", icon: <Lock />, license: "Open source", platform: "Cross-platform", repo: "https://github.com/openwall/john" },
  { name: "Aircrack-ng", category: "Wireless", desc: "Complete suite for Wi-Fi network auditing & WPA cracking.", icon: <Wifi />, license: "Open source", platform: "Linux", repo: "https://github.com/aircrack-ng/aircrack-ng" },
  { name: "Volatility 3", category: "Forensics", desc: "Memory forensics framework for incident response.", icon: <Database />, license: "Open source", platform: "Cross-platform", repo: "https://github.com/volatilityfoundation/volatility3" },
  { name: "sqlmap", category: "Web", desc: "Automated SQL injection detection & exploitation.", icon: <Database />, license: "Open source", platform: "Cross-platform", repo: "https://github.com/sqlmapproject/sqlmap" },
  { name: "Suricata", category: "Defensive", desc: "High-performance IDS / IPS with rich rule language.", icon: <ShieldAlert />, license: "Open source", platform: "Cross-platform", repo: "https://github.com/OISF/suricata" },
  { name: "Nuclei", category: "Recon", desc: "Template-driven vulnerability scanner — fast & community-fed.", icon: <Radio />, license: "Open source", platform: "Cross-platform", repo: "https://github.com/projectdiscovery/nuclei" },
  { name: "BloodHound", category: "Exploitation", desc: "Active Directory attack path analysis via graph theory.", icon: <Network />, license: "Open source", platform: "Cross-platform", repo: "https://github.com/BloodHoundAD/BloodHound" },
  { name: "Autopsy", category: "Forensics", desc: "Digital forensics platform for disk image analysis.", icon: <Wrench />, license: "Open source", platform: "Windows / Linux", repo: "https://github.com/sleuthkit/autopsy" },
  { name: "Wazuh", category: "Defensive", desc: "Open-source XDR & SIEM with HIDS, log analysis & FIM.", icon: <Eye />, license: "Open source", platform: "Cross-platform", repo: "https://github.com/wazuh/wazuh" },
];

const catColor: Record<string, string> = {
  Recon: "border-primary/40 text-terminal",
  Exploitation: "border-destructive/40 text-destructive",
  Web: "border-warning/40 text-warning",
  Network: "border-primary/40 text-terminal",
  Wireless: "border-warning/40 text-warning",
  Forensics: "border-chart-2/40 text-chart-2",
  Cracking: "border-destructive/40 text-destructive",
  Defensive: "border-success/40 text-success",
};

function ToolsPage() {
  return (
    <SiteLayout>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-2xl">
          <p className="font-mono text-xs text-terminal mb-3">$ which {"{tool}"}</p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Tools arsenal</h1>
          <p className="mt-3 text-muted-foreground">
            The right tool for every stage of the kill chain — recon, exploit, post-exploit,
            forensics, and defense. Each comes with usage guides and lab integrations.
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
          {tools.map((t) => (
            <article
              key={t.name}
              className="group rounded-lg border border-border bg-card p-6 hover:border-primary/40 transition-colors flex flex-col"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-terminal [&>svg]:h-5 [&>svg]:w-5">
                  {t.icon}
                </div>
                <Badge variant="outline" className={`font-mono text-xs ${catColor[t.category]}`}>
                  {t.category}
                </Badge>
              </div>

              <h3 className="mt-4 text-lg font-semibold font-mono group-hover:text-terminal transition-colors">
                {t.name}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground flex-1">{t.desc}</p>

              <div className="mt-4 pt-4 border-t border-border/60 flex items-center justify-between text-xs font-mono text-muted-foreground">
                <span>{t.license}</span>
                <span>{t.platform}</span>
              </div>

              <Button
                variant="ghost"
                size="sm"
                asChild
                className="mt-3 justify-start text-terminal hover:text-terminal hover:bg-primary/10 -ml-2"
              >
                <a href={t.repo} target="_blank" rel="noreferrer">
                  <Github /> $ git clone {t.name} →
                </a>
              </Button>
            </article>
          ))}
        </div>

        <div className="mt-16 rounded-lg border border-border bg-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <TerminalIcon className="h-6 w-6 text-terminal mt-0.5" />
            <div>
              <h3 className="font-semibold">Pre-loaded in every lab</h3>
              <p className="text-sm text-muted-foreground mt-1">
                All Pro & Elite labs ship with these tools pre-installed. No setup, no version drift.
              </p>
            </div>
          </div>
          <Button asChild className="font-mono shrink-0">
            <Link to="/labs">Launch a lab →</Link>
          </Button>
        </div>
      </section>
    </SiteLayout>
  );
}
