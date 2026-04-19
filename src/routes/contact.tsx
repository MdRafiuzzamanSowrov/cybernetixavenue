import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MessageSquare } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Cybernetix_Avenue" },
      { name: "description", content: "Get in touch about training, bug bounty programs, or security services." },
      { property: "og:title", content: "Contact Cybernetix_Avenue" },
      { property: "og:description", content: "Reach out about subscriptions, services, or partnerships." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <SiteLayout>
      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <p className="font-mono text-xs text-terminal mb-3">$ echo $contact</p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Get in touch</h1>
            <p className="mt-4 text-muted-foreground">
              Questions about plans, services, or running a private bug bounty? Drop us a line.
            </p>
            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-terminal mt-0.5" />
                <div>
                  <div className="text-sm font-medium">Email</div>
                  <div className="text-sm text-muted-foreground font-mono">hello@cybernetix-avenue.dev</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MessageSquare className="h-5 w-5 text-terminal mt-0.5" />
                <div>
                  <div className="text-sm font-medium">Response time</div>
                  <div className="text-sm text-muted-foreground">Usually within 1 business day</div>
                </div>
              </div>
            </div>
          </div>

          <form
            className="rounded-lg border border-border bg-card p-6 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              alert("Thanks — we'll be in touch.");
            }}
          >
            <div>
              <Label htmlFor="name">Name</Label>
              <Input id="name" name="name" required maxLength={100} className="mt-1.5" />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" required maxLength={255} className="mt-1.5" />
            </div>
            <div>
              <Label htmlFor="message">Message</Label>
              <Textarea id="message" name="message" required maxLength={1000} rows={5} className="mt-1.5" />
            </div>
            <Button type="submit" className="w-full font-mono">
              ./send →
            </Button>
          </form>
        </div>
      </section>
    </SiteLayout>
  );
}
