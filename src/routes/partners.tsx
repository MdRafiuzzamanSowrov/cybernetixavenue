import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/site/PlaceholderPage";

export const Route = createFileRoute("/partners")({
  head: () => ({
    meta: [
      { title: "Partners — Cybernetix_Avenue" },
      { name: "description", content: "Strategic partners and alliances powering Cybernetix_Avenue." },
      { property: "og:title", content: "Partners — Cybernetix_Avenue" },
      { property: "og:description", content: "Strategic partners and alliances powering Cybernetix_Avenue." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => (
    <PlaceholderPage
      eyebrow="$ cat /partners.md"
      title="Our Partners"
      description="Technology and channel partners who help us deliver world-class security services."
    />
  ),
});
