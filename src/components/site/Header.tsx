import { useState } from "react";
import { Link, useNavigate, useRouter } from "@tanstack/react-router";
import { LogOut, ArrowLeft, GraduationCap, Briefcase, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { useIsAcademy } from "@/hooks/useSiteContext";

const serviceNav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/clients", label: "Clients" },
  { to: "/partners", label: "Partners" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
] as const;

const academyNav = [
  { to: "/academy", label: "Home" },
  { to: "/courses", label: "Courses" },
  { to: "/instructors", label: "Instructors" },
  { to: "/labs", label: "Labs" },
  { to: "/leaderboard", label: "Leaderboard" },
  { to: "/verify", label: "Verify" },
] as const;

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, isAdmin, signOut } = useAuth();
  const navigate = useNavigate();
  const router = useRouter();
  const isAcademy = useIsAcademy();
  const nav = isAcademy ? academyNav : serviceNav;

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-2">
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => router.history.back()} aria-label="Go back">
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <Link to={isAcademy ? "/academy" : "/"} className="flex min-w-0 items-center gap-2 group">
            <span className="truncate font-mono text-xs font-semibold sm:text-sm">
              Cybernetix<span className="text-terminal">_{isAcademy ? "Academy" : "Avenue"}</span>
            </span>
          </Link>
        </div>
        <nav className="hidden xl:flex items-center gap-1">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="px-2.5 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-md hover:bg-muted/50"
              activeProps={{ className: "px-2.5 py-2 text-sm text-foreground rounded-md bg-muted/60" }}
              activeOptions={{ exact: item.to === "/" || item.to === "/academy" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <div className="hidden xl:flex items-center rounded-md border border-border bg-muted/30 p-0.5 font-mono text-xs">
            <button
              type="button"
              onClick={() => navigate({ to: "/" })}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-sm transition-colors ${
                !isAcademy ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
              }`}
              aria-pressed={!isAcademy}
            >
              <Briefcase className="h-3.5 w-3.5" />
              Service
            </button>
            <button
              type="button"
              onClick={() => navigate({ to: "/academy" })}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-sm transition-colors ${
                isAcademy ? "bg-background text-terminal shadow-sm" : "text-muted-foreground hover:text-foreground"
              }`}
              aria-pressed={isAcademy}
            >
              <GraduationCap className="h-3.5 w-3.5" />
              Academy
            </button>
          </div>
          {user ? (
            <>
              {isAdmin && (
                <Button variant="ghost" size="sm" asChild className="hidden xl:inline-flex font-mono text-warning">
                  <Link to="/admin">Admin</Link>
                </Button>
              )}
              {isAcademy && (
                <Button variant="ghost" size="sm" asChild className="hidden xl:inline-flex">
                  <Link to="/dashboard">Dashboard</Link>
                </Button>
              )}
              <Button
                variant="outline"
                size="sm"
                onClick={() => signOut().then(() => navigate({ to: "/" }))}
                className="hidden font-mono xl:inline-flex"
              >
                <LogOut className="h-4 w-4 sm:mr-2" />
                <span className="hidden sm:inline">Sign out</span>
              </Button>
            </>
          ) : (
            <>
              <Button variant="ghost" size="sm" asChild className="hidden xl:inline-flex">
                <Link to="/auth">Sign in</Link>
              </Button>
              <Button size="sm" asChild className="hidden font-mono xl:inline-flex">
                <Link to="/auth">Get started</Link>
              </Button>
            </>
          )}
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="xl:hidden"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>
      {mobileMenuOpen && (
        <div id="mobile-navigation" className="border-t border-border/60 bg-background px-4 py-4 shadow-lg sm:px-6 lg:px-8 xl:hidden">
          <nav className="mx-auto grid max-w-7xl gap-1" aria-label="Mobile navigation">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-md px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-muted/50 hover:text-foreground"
                activeProps={{ className: "rounded-md bg-muted/60 px-3 py-2.5 text-sm text-foreground" }}
                activeOptions={{ exact: item.to === "/" || item.to === "/academy" }}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2 border-t border-border/60 pt-3">
              <Button variant={!isAcademy ? "secondary" : "ghost"} onClick={() => { navigate({ to: "/" }); setMobileMenuOpen(false); }} className="justify-start">
                <Briefcase className="h-4 w-4" /> Service
              </Button>
              <Button variant={isAcademy ? "secondary" : "ghost"} onClick={() => { navigate({ to: "/academy" }); setMobileMenuOpen(false); }} className="justify-start">
                <GraduationCap className="h-4 w-4" /> Academy
              </Button>
            </div>
            <div className="mt-2 grid gap-1 border-t border-border/60 pt-3">
              {user ? (
                <>
                  {isAdmin && <Button variant="ghost" asChild className="justify-start"><Link to="/admin" onClick={() => setMobileMenuOpen(false)}>Admin</Link></Button>}
                  {isAcademy && <Button variant="ghost" asChild className="justify-start"><Link to="/dashboard" onClick={() => setMobileMenuOpen(false)}>Dashboard</Link></Button>}
                  <Button variant="ghost" onClick={() => signOut().then(() => navigate({ to: "/" }))} className="justify-start">
                    <LogOut className="h-4 w-4" /> Sign out
                  </Button>
                </>
              ) : (
                <>
                  <Button variant="ghost" asChild className="justify-start"><Link to="/auth" onClick={() => setMobileMenuOpen(false)}>Sign in</Link></Button>
                  <Button asChild className="justify-start"><Link to="/auth" onClick={() => setMobileMenuOpen(false)}>Get started</Link></Button>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
