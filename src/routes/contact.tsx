import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/site/PlaceholderPage";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Cybernetix_Avenue" },
      { name: "description", content: "Get in touch with the Cybernetix_Avenue team." },
      { property: "og:title", content: "Contact — Cybernetix_Avenue" },
      { property: "og:description", content: "Get in touch with the Cybernetix_Avenue team." },
    ],
  }),
  component: () => (
    <PlaceholderPage
      eyebrow="$ mail -s 'hello' team@"
      title="Contact"
      description="Reach out for services, partnerships, or general inquiries. Contact form coming soon."
    />
  ),
});
