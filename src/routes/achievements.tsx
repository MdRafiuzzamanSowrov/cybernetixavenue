import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/site/PlaceholderPage";

export const Route = createFileRoute("/achievements")({
  head: () => ({
    meta: [
      { title: "Achievements — Cybernetix Academy" },
      { name: "description", content: "Badges, milestones and CTF accolades earned across the academy." },
      { property: "og:title", content: "Achievements — Cybernetix Academy" },
      { property: "og:description", content: "Badges, milestones and CTF accolades earned across the academy." },
    ],
  }),
  component: () => (
    <PlaceholderPage
      eyebrow="$ cat /achievements"
      title="Achievements"
      description="Badges, milestones, and CTF accolades earned by learners. Showcase coming soon."
    />
  ),
});
