import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/site/PlaceholderPage";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Cybernetix_Avenue" },
      { name: "description", content: "Photos from events, training sessions and the Cybernetix team." },
      { property: "og:title", content: "Gallery — Cybernetix_Avenue" },
      { property: "og:description", content: "Photos from events, training sessions and the Cybernetix team." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => (
    <PlaceholderPage
      eyebrow="$ open /gallery"
      title="Gallery"
      description="Moments from our events, trainings, and team. Photo gallery coming soon."
    />
  ),
});
