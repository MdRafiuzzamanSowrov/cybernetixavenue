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
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ToolsPage,
});

const categories = ["All", "Recon", "Exploitation", "Web", "Network", "Wireless", "Forensics", "Cracking", "Defensive", "CTF"];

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
  { name: "Impacket", category: "Exploitation", desc: "Python classes for crafting & decoding network protocols (SMB, Kerberos, MSRPC).", icon: <Network />, license: "Open source", platform: "Cross-platform", repo: "https://github.com/fortra/impacket" },
  { name: "CrackMapExec", category: "Exploitation", desc: "Swiss army knife for pentesting Windows/Active Directory environments.", icon: <ShieldAlert />, license: "Open source", platform: "Cross-platform", repo: "https://github.com/byt3bl33d3r/CrackMapExec" },
  { name: "Mimikatz", category: "Exploitation", desc: "Extract plaintext passwords, hashes, PINs & Kerberos tickets from memory.", icon: <Lock />, license: "Open source", platform: "Windows", repo: "https://github.com/gentilkiwi/mimikatz" },
  { name: "Ghidra", category: "Forensics", desc: "NSA-built reverse engineering suite for binary analysis & decompilation.", icon: <Cpu />, license: "Open source", platform: "Cross-platform", repo: "https://github.com/NationalSecurityAgency/ghidra" },
  { name: "Radare2", category: "Forensics", desc: "Portable reversing framework — disassembler, debugger, hex editor.", icon: <TerminalIcon />, license: "Open source", platform: "Cross-platform", repo: "https://github.com/radareorg/radare2" },
  { name: "Frida", category: "Exploitation", desc: "Dynamic instrumentation toolkit for reverse engineers & researchers.", icon: <Cpu />, license: "Open source", platform: "Cross-platform", repo: "https://github.com/frida/frida" },
  { name: "Cobalt Strike (CS)", category: "Exploitation", desc: "Adversary simulation & red team ops — open-source alternatives like Sliver.", icon: <ShieldAlert />, license: "Open source", platform: "Cross-platform", repo: "https://github.com/BishopFox/sliver" },
  { name: "Empire", category: "Exploitation", desc: "PowerShell & Python post-exploitation framework with C2 capabilities.", icon: <TerminalIcon />, license: "Open source", platform: "Cross-platform", repo: "https://github.com/BC-SECURITY/Empire" },
  { name: "Responder", category: "Network", desc: "LLMNR, NBT-NS & MDNS poisoner with built-in rogue auth servers.", icon: <Radio />, license: "Open source", platform: "Linux", repo: "https://github.com/lgandx/Responder" },
  { name: "Bettercap", category: "Network", desc: "Swiss army knife for network attacks — MITM, sniffing, spoofing.", icon: <Wifi />, license: "Open source", platform: "Cross-platform", repo: "https://github.com/bettercap/bettercap" },
  { name: "ZAP", category: "Web", desc: "OWASP Zed Attack Proxy — automated web app security scanner.", icon: <Bug />, license: "Open source", platform: "Cross-platform", repo: "https://github.com/zaproxy/zaproxy" },
  { name: "Caido", category: "Web", desc: "Modern lightweight web security auditing toolkit (Burp alternative).", icon: <Bug />, license: "Freemium", platform: "Cross-platform", repo: "https://github.com/caido/caido" },
  { name: "Subfinder", category: "Recon", desc: "Fast passive subdomain enumeration tool by ProjectDiscovery.", icon: <Search />, license: "Open source", platform: "Cross-platform", repo: "https://github.com/projectdiscovery/subfinder" },
  { name: "Amass", category: "Recon", desc: "In-depth attack surface mapping & external asset discovery (OWASP).", icon: <Network />, license: "Open source", platform: "Cross-platform", repo: "https://github.com/owasp-amass/amass" },
  { name: "httpx", category: "Recon", desc: "Fast multi-purpose HTTP toolkit for probing live hosts.", icon: <Radio />, license: "Open source", platform: "Cross-platform", repo: "https://github.com/projectdiscovery/httpx" },
  { name: "MobSF", category: "Web", desc: "Mobile Security Framework — automated pentesting for Android/iOS.", icon: <ShieldAlert />, license: "Open source", platform: "Cross-platform", repo: "https://github.com/MobSF/Mobile-Security-Framework-MobSF" },
  { name: "TheHive", category: "Defensive", desc: "Scalable SIRP — Security Incident Response Platform for SOCs.", icon: <ShieldAlert />, license: "Open source", platform: "Cross-platform", repo: "https://github.com/TheHive-Project/TheHive" },
  { name: "Velociraptor", category: "Forensics", desc: "Endpoint visibility & digital forensics at scale via VQL.", icon: <Eye />, license: "Open source", platform: "Cross-platform", repo: "https://github.com/Velocidex/velociraptor" },
  { name: "Sliver", category: "Exploitation", desc: "Cross-platform adversary emulation & red team C2 framework.", icon: <ShieldAlert />, license: "Open source", platform: "Cross-platform", repo: "https://github.com/BishopFox/sliver" },
  { name: "Kismet", category: "Wireless", desc: "Wireless network & device detector, sniffer, wardriving tool & WIDS.", icon: <Wifi />, license: "Open source", platform: "Cross-platform", repo: "https://github.com/kismetwireless/kismet" },
  { name: "Hydra", category: "Cracking", desc: "Parallelized network login cracker supporting 50+ protocols.", icon: <Lock />, license: "Open source", platform: "Cross-platform", repo: "https://github.com/vanhauser-thc/thc-hydra" },

  // ===== CTF-focused tools =====
  { name: "CyberChef", category: "CTF", desc: "The cyber swiss army knife — encoding, encryption & data analysis in browser.", icon: <Wrench />, license: "Open source", platform: "Web / Cross-platform", repo: "https://github.com/gchq/CyberChef" },
  { name: "pwntools", category: "CTF", desc: "CTF framework & exploit dev library for binary exploitation in Python.", icon: <TerminalIcon />, license: "Open source", platform: "Cross-platform", repo: "https://github.com/Gallopsled/pwntools" },
  { name: "GEF", category: "CTF", desc: "GDB Enhanced Features — modern GDB plugin for exploit devs & reversers.", icon: <Cpu />, license: "Open source", platform: "Linux", repo: "https://github.com/hugsy/gef" },
  { name: "pwndbg", category: "CTF", desc: "GDB plugin that makes debugging suck less — for pwning & reversing.", icon: <Cpu />, license: "Open source", platform: "Linux", repo: "https://github.com/pwndbg/pwndbg" },
  { name: "angr", category: "CTF", desc: "Python framework for analyzing binaries — symbolic execution & more.", icon: <Cpu />, license: "Open source", platform: "Cross-platform", repo: "https://github.com/angr/angr" },
  { name: "ROPgadget", category: "CTF", desc: "Search ROP/JOP gadgets in binaries for exploit chain construction.", icon: <ShieldAlert />, license: "Open source", platform: "Cross-platform", repo: "https://github.com/JonathanSalwan/ROPgadget" },
  { name: "one_gadget", category: "CTF", desc: "Find one-shot RCE gadgets in libc — staple of pwn challenges.", icon: <ShieldAlert />, license: "Open source", platform: "Cross-platform", repo: "https://github.com/david942j/one_gadget" },
  { name: "RsaCtfTool", category: "CTF", desc: "Recover RSA private keys from public keys via known attacks (crypto challs).", icon: <Lock />, license: "Open source", platform: "Cross-platform", repo: "https://github.com/RsaCtfTool/RsaCtfTool" },
  { name: "stegsolve", category: "CTF", desc: "Steganography solver — image plane analysis for stego challenges.", icon: <Eye />, license: "Open source", platform: "Cross-platform", repo: "https://github.com/eugenekolo/sec-tools/tree/master/stego/stegsolve" },
  { name: "zsteg", category: "CTF", desc: "Detect stego data in PNG/BMP files — LSB, ZLIB & more.", icon: <Eye />, license: "Open source", platform: "Cross-platform", repo: "https://github.com/zed-0xff/zsteg" },
  { name: "steghide", category: "CTF", desc: "Hide & extract data in JPEG/BMP/WAV/AU files — classic stego tool.", icon: <Eye />, license: "Open source", platform: "Cross-platform", repo: "https://github.com/StefanoDeVuono/steghide" },
  { name: "binwalk", category: "CTF", desc: "Firmware/file analysis & extraction — essential for forensics challenges.", icon: <Search />, license: "Open source", platform: "Cross-platform", repo: "https://github.com/ReFirmLabs/binwalk" },
  { name: "foremost", category: "CTF", desc: "File carving by header/footer — recover hidden files from disk images.", icon: <Database />, license: "Open source", platform: "Cross-platform", repo: "https://github.com/korczis/foremost" },
  { name: "exiftool", category: "CTF", desc: "Read/write metadata from images, docs, audio — flag-hunting essential.", icon: <Search />, license: "Open source", platform: "Cross-platform", repo: "https://github.com/exiftool/exiftool" },
  { name: "PNGCheck", category: "CTF", desc: "Verify integrity of PNG files & spot tampering in stego challenges.", icon: <Wrench />, license: "Open source", platform: "Cross-platform", repo: "https://github.com/Changaco/pngcheck" },
  { name: "pwninit", category: "CTF", desc: "Auto-set up pwn challenge directory — patches libc, binary perms, scripts.", icon: <TerminalIcon />, license: "Open source", platform: "Linux", repo: "https://github.com/io12/pwninit" },
  { name: "Cutter", category: "CTF", desc: "Free GUI reverse engineering platform powered by Rizin — RE challenges.", icon: <Cpu />, license: "Open source", platform: "Cross-platform", repo: "https://github.com/rizinorg/cutter" },
  { name: "dnSpy", category: "CTF", desc: ".NET assembly debugger & decompiler — for RE on Windows binaries.", icon: <Cpu />, license: "Open source", platform: "Windows", repo: "https://github.com/dnSpyEx/dnSpy" },
  { name: "apktool", category: "CTF", desc: "Reverse engineer Android APKs — decode resources & rebuild.", icon: <Wrench />, license: "Open source", platform: "Cross-platform", repo: "https://github.com/iBotPeaches/Apktool" },
  { name: "feroxbuster", category: "CTF", desc: "Fast Rust-based content discovery for web CTF recon.", icon: <Search />, license: "Open source", platform: "Cross-platform", repo: "https://github.com/epi052/feroxbuster" },
  { name: "gobuster", category: "CTF", desc: "Brute-force URIs, DNS subdomains & vhosts — Go-powered web recon.", icon: <Search />, license: "Open source", platform: "Cross-platform", repo: "https://github.com/OJ/gobuster" },
  { name: "PayloadsAllTheThings", category: "CTF", desc: "Massive payload & bypass cheat-sheet repo — CTF lifesaver.", icon: <ShieldAlert />, license: "Open source", platform: "Cross-platform", repo: "https://github.com/swisskyrepo/PayloadsAllTheThings" },
  { name: "SecLists", category: "CTF", desc: "Collection of wordlists for security testing — fuzzing, brute force, recon.", icon: <Database />, license: "Open source", platform: "Cross-platform", repo: "https://github.com/danielmiessler/SecLists" },
  { name: "ctf-tools", category: "CTF", desc: "Install scripts for hundreds of CTF tools — bootstrap your toolbox fast.", icon: <Wrench />, license: "Open source", platform: "Linux", repo: "https://github.com/zardus/ctf-tools" },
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
  CTF: "border-chart-2/40 text-chart-2",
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
