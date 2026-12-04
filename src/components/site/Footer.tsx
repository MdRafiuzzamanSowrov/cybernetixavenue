import { Link } from "@tanstack/react-router";
import { useIsAcademy } from "@/hooks/useSiteContext";

export function Footer() {
  const isAcademy = useIsAcademy();
  const companyLinks = [
    { to: "/about", label: "About" },
    { to: "/team", label: "Team" },
    { to: "/partners", label: "Partners" },
    ...(!isAcademy ? [{ to: "/contact", label: "Contact" }] : []),
  ];

  return (
    <footer className="border-t border-border/60 mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 grid gap-8 md:grid-cols-4">
        <div>
          <div className="font-mono text-sm font-semibold">
            Cybernetix<span className="text-terminal">_Avenue_</span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground max-w-xs">
            Learn offense. Practice defense. Earn from real-world impact.
          </p>
        </div>
        <FooterCol title="Academy" links={[
          { to: "/academy", label: "Academy Home" },
          { to: "/courses", label: "Courses" },
          { to: "/labs", label: "CTF Labs" },
          { to: "/leaderboard", label: "Leaderboard" },
        ]} />
        <FooterCol title="Services" links={[
          { to: "/services", label: "VAPT" },
          { to: "/services", label: "Pentest" },
          { to: "/services", label: "Consulting" },
          { to: "/clients", label: "Clients" },
        ]} />
        <FooterCol title="Company" links={companyLinks} />
      </div>
      <div className="border-t border-border/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground font-mono">
          <span>© {new Date().getFullYear()} Cybernetix_Avenue — all systems nominal.</span>
          <span>$ uptime: <span className="text-terminal">99.97%</span></span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { to: string; label: string }[] }) {
  return (
    <div>
      <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{title}</h4>
      <ul className="mt-3 space-y-2">
        {links.map((l, i) => (
          <li key={i}>
            <Link to={l.to} className="text-sm text-foreground/80 hover:text-terminal transition-colors">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
