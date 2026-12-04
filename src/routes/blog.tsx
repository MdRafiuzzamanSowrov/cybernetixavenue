import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/site/PlaceholderPage";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog — Cybernetix_Avenue" },
      { name: "description", content: "Security research, writeups, and announcements from Cybernetix_Avenue." },
      { property: "og:title", content: "Blog — Cybernetix_Avenue" },
      { property: "og:description", content: "Security research, writeups, and announcements from Cybernetix_Avenue." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => (
    <PlaceholderPage
      eyebrow="$ tail -f /blog"
      title="Blog"
      description="Research, writeups, and announcements from the Cybernetix team. New posts coming soon."
    />
  ),
});
