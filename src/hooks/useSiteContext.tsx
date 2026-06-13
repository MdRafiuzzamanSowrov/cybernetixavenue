import { useRouterState } from "@tanstack/react-router";

const ACADEMY_PATHS = [
  "/academy",
  "/courses",
  "/labs",
  "/leaderboard",
  "/instructors",
  "/verify",
  "/achievements",
];

/**
 * Returns true when the user is on the academy subdomain
 * (academy.*) or visiting an academy-scoped route.
 */
export function useIsAcademy() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  const hostIsAcademy =
    typeof window !== "undefined" &&
    window.location.hostname.toLowerCase().startsWith("academy.");

  const pathIsAcademy = ACADEMY_PATHS.some(
    (p) => pathname === p || pathname.startsWith(`${p}/`),
  );

  return hostIsAcademy || pathIsAcademy;
}
