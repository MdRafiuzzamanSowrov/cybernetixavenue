import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/site/PlaceholderPage";

export const Route = createFileRoute("/verify")({
  head: () => ({
    meta: [
      { title: "Verify Certificate — Cybernetix Academy" },
      { name: "description", content: "Verify the authenticity of a Cybernetix Academy certificate." },
      { property: "og:title", content: "Verify Certificate — Cybernetix Academy" },
      { property: "og:description", content: "Verify the authenticity of a Cybernetix Academy certificate." },
    ],
  }),
  component: () => (
    <PlaceholderPage
      eyebrow="$ verify --certificate"
      title="Verify a Certificate"
      description="Look up and verify any certificate issued by Cybernetix Academy. Verification tool coming soon."
    />
  ),
});
