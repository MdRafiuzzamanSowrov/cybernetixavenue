import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/site/PlaceholderPage";

export const Route = createFileRoute("/instructors")({
  head: () => ({
    meta: [
      { title: "Instructors — Cybernetix Academy" },
      { name: "description", content: "Meet the instructors behind Cybernetix Academy courses." },
      { property: "og:title", content: "Instructors — Cybernetix Academy" },
      { property: "og:description", content: "Meet the instructors behind Cybernetix Academy courses." },
    ],
  }),
  component: () => (
    <PlaceholderPage
      eyebrow="$ whoami --instructors"
      title="Instructors"
      description="Working practitioners and researchers who author Cybernetix Academy content. Profiles coming soon."
    />
  ),
});
