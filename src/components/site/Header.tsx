import { Link } from "@tanstack/react-router";
import { Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";

const nav = [
  { to: "/courses", label: "Learn" },
  { to: "/labs", label: "Labs" },
  { to: "/projects", label: "Projects" },
  { to: "/tools", label: "Tools" },
  { to: "/bounty", label: "Bounty" },
  { to: "/services", label: "Services" },
] as const;

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="flex h-8 w-8 items-center justify-center rounded-md border border-primary/40 bg-primary/10 text-primary group-hover:glow-terminal transition-shadow">
            <Terminal className="h-4 w-4" />
          </div>
          <span className="font-mono text-sm font-semibold tracking-tight">
            Cybernetix<span className="text-terminal">_Avenue</span>
            <span className="text-terminal animate-pulse">_</span>
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-1">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-md hover:bg-muted/50"
              activeProps={{ className: "px-3 py-2 text-sm text-foreground rounded-md bg-muted/60" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" asChild className="hidden sm:inline-flex">
            <Link to="/contact">Sign in</Link>
          </Button>
          <Button size="sm" asChild className="font-mono">
            <Link to="/pricing">Get started</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
