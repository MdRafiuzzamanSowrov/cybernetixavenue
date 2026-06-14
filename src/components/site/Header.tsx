import { Link, useNavigate, useRouter } from "@tanstack/react-router";
import { LogOut, ArrowLeft, GraduationCap, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { useIsAcademy } from "@/hooks/useSiteContext";

const serviceNav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/academy", label: "Academy" },
  { to: "/clients", label: "Clients" },
  { to: "/partners", label: "Partners" },
  { to: "/blog", label: "Blog" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
] as const;

const academyNav = [
  { to: "/academy", label: "Home" },
  { to: "/courses", label: "Courses" },
  { to: "/instructors", label: "Instructors" },
  { to: "/labs", label: "Labs" },
  { to: "/leaderboard", label: "Leaderboard" },
  { to: "/blog", label: "Blog" },
  { to: "/verify", label: "Verify" },
  { to: "/achievements", label: "Achievements" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const { user, isAdmin, signOut } = useAuth();
  const navigate = useNavigate();
  const router = useRouter();
  const isAcademy = useIsAcademy();
  const nav = isAcademy ? academyNav : serviceNav;

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => router.history.back()} aria-label="Go back">
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <Link to={isAcademy ? "/academy" : "/"} className="flex items-center gap-2 group">
            <span className="font-mono text-sm font-semibold tracking-tight">
              Cybernetix<span className="text-terminal">_{isAcademy ? "Academy" : "Avenue"}</span>
            </span>
          </Link>
        </div>
        <nav className="hidden md:flex items-center gap-1">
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
        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center rounded-md border border-border bg-muted/30 p-0.5 font-mono text-xs">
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
                <Button variant="ghost" size="sm" asChild className="hidden sm:inline-flex font-mono text-warning">
                  <Link to="/admin">Admin</Link>
                </Button>
              )}
              <Button variant="ghost" size="sm" asChild className="hidden sm:inline-flex">
                <Link to="/dashboard">Dashboard</Link>
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => signOut().then(() => navigate({ to: "/" }))}
                className="font-mono"
              >
                <LogOut className="h-4 w-4 sm:mr-2" />
                <span className="hidden sm:inline">Sign out</span>
              </Button>
            </>
          ) : (
            <>
              <Button variant="ghost" size="sm" asChild className="hidden sm:inline-flex">
                <Link to="/auth">Sign in</Link>
              </Button>
              <Button size="sm" asChild className="font-mono">
                <Link to="/auth">Get started</Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
