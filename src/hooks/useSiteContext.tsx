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
 * Returns true when the user is in the academy section of the site.
 */
export function useIsAcademy() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return ACADEMY_PATHS.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}
