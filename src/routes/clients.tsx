import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/site/PlaceholderPage";

export const Route = createFileRoute("/clients")({
  head: () => ({
    meta: [
      { title: "Clients — Cybernetix_Avenue" },
      { name: "description", content: "Organizations who trust Cybernetix_Avenue for their security needs." },
      { property: "og:title", content: "Clients — Cybernetix_Avenue" },
      { property: "og:description", content: "Organizations who trust Cybernetix_Avenue for their security needs." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => (
    <PlaceholderPage
      eyebrow="$ ls /clients"
      title="Our Clients"
      description="Organizations that trust Cybernetix_Avenue to secure their stack. Client logos and case studies coming soon."
    />
  ),
});
