import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing — Cybernetix_Avenue" },
      { name: "description", content: "Free, Pro, and Elite plans. Subscribe monthly. Cancel anytime." },
      { property: "og:title", content: "Pricing — Cybernetix_Avenue" },
      { property: "og:description", content: "Three plans, one mission: make you better at security." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PricingPage,
});

const tiers = [
  {
    name: "Free",
    price: "$0",
    cadence: "forever",
    desc: "Get started with the fundamentals.",
    features: ["3 free courses", "Easy CTF challenges", "Browse services & programs", "Public leaderboard view"],
    cta: "Start free",
    highlight: false,
  },
  {
    name: "Pro",
    price: "$19",
    cadence: "/ month",
    desc: "For learners and active hackers.",
    features: ["All courses & tracks", "All CTF challenges", "Writeups after solve", "Leaderboard badges", "Public bounty programs"],
    cta: "Go Pro",
    highlight: true,
  },
  {
    name: "Elite",
    price: "$49",
    cadence: "/ month",
    desc: "For serious researchers and teams.",
    features: ["Everything in Pro", "Early access labs", "Private bounty programs", "Certification exam vouchers", "Priority triage"],
    cta: "Go Elite",
    highlight: false,
  },
];

function PricingPage() {
  return (
    <SiteLayout>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <p className="font-mono text-xs text-terminal mb-3">$ cat pricing.txt</p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Simple, hacker-friendly pricing</h1>
          <p className="mt-3 text-muted-foreground">
            Start free. Upgrade when you outgrow it. Cancel any time.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3 max-w-5xl mx-auto">
          {tiers.map((t) => (
            <div
              key={t.name}
              className={`relative rounded-2xl border p-8 bg-card transition-all ${
                t.highlight
                  ? "border-primary/60 glow-terminal"
                  : "border-border hover:border-primary/30"
              }`}
            >
              {t.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-mono font-semibold">
                  most popular
                </div>
              )}
              <h3 className="text-lg font-semibold">{t.name}</h3>
              <p className="text-sm text-muted-foreground mt-1">{t.desc}</p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-4xl font-bold font-mono">{t.price}</span>
                <span className="text-sm text-muted-foreground font-mono">{t.cadence}</span>
              </div>
              <Button
                asChild
                className={`mt-6 w-full font-mono ${t.highlight ? "glow-terminal" : ""}`}
                variant={t.highlight ? "default" : "outline"}
              >
                <Link to="/about">{t.cta}</Link>
              </Button>
              <ul className="mt-8 space-y-3">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <Check className="h-4 w-4 text-terminal mt-0.5 shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="text-center text-xs text-muted-foreground font-mono mt-10">
          # corporate / team plans available — <Link to="/about" className="text-terminal hover:underline">learn more</Link>
        </p>
      </section>
    </SiteLayout>
  );
}
