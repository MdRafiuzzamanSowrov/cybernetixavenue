import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { CalendarCheck, Mail, Phone, User } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Cybernetix_Avenue" },
      { name: "description", content: "Book a free consultation with the Cybernetix_Avenue team." },
      { property: "og:title", content: "Contact — Cybernetix_Avenue" },
      { property: "og:description", content: "Book a free consultation with the Cybernetix_Avenue team." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ContactPage,
});

const consultSchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(100),
  email: z.string().trim().email("Enter a valid email address").max(255),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9\s-]{7,20}$/, "Enter a valid mobile number"),
  message: z.string().trim().max(1000).optional(),
});

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = consultSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of result.error.issues) {
        fieldErrors[issue.path[0] as string] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  return (
    <SiteLayout>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-2xl">
          <p className="font-mono text-xs text-terminal mb-3">$ mail -s 'hello' team@</p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Book a consultation</h1>
          <p className="mt-3 text-muted-foreground">
            Tell us about your project and we'll schedule a free 30-minute scoping call.
          </p>
        </div>

        <div className="mt-12 max-w-xl">
          {submitted ? (
            <div className="rounded-lg border border-primary/40 bg-card p-8 text-center">
              <CalendarCheck className="h-10 w-10 text-terminal mx-auto mb-4" />
              <h2 className="text-xl font-semibold">Request received</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Thanks, {form.name.split(" ")[0]}! We'll reach out to you at{" "}
                <span className="text-terminal font-mono">{form.email}</span> shortly to confirm
                your consultation slot.
              </p>
              <Button
                variant="outline"
                className="mt-6 font-mono"
                onClick={() => {
                  setSubmitted(false);
                  setForm({ name: "", email: "", phone: "", message: "" });
                }}
              >
                Send another request
              </Button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="rounded-lg border border-border bg-card p-6 sm:p-8 space-y-5">
              <div className="space-y-2">
                <Label htmlFor="name" className="flex items-center gap-2">
                  <User className="h-3.5 w-3.5 text-terminal" /> Full name
                </Label>
                <Input id="name" value={form.name} onChange={set("name")} placeholder="Your name" maxLength={100} />
                {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-terminal" /> Email address
                </Label>
                <Input id="email" type="email" value={form.email} onChange={set("email")} placeholder="you@company.com" maxLength={255} />
                {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone" className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 text-terminal" /> Mobile number
                </Label>
                <Input id="phone" type="tel" value={form.phone} onChange={set("phone")} placeholder="+880 1XXX-XXXXXX" maxLength={20} />
                {errors.phone && <p className="text-xs text-destructive">{errors.phone}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">What do you need help with? (optional)</Label>
                <Textarea
                  id="message"
                  value={form.message}
                  onChange={set("message")}
                  placeholder="e.g. Web app pentest for our fintech platform"
                  rows={4}
                  maxLength={1000}
                />
                {errors.message && <p className="text-xs text-destructive">{errors.message}</p>}
              </div>
              <Button type="submit" className="w-full font-mono glow-terminal">
                Request consultation
              </Button>
            </form>
          )}
        </div>
      </section>
    </SiteLayout>
  );
}
