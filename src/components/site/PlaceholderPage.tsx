import type { ReactNode } from "react";
import { SiteLayout } from "./SiteLayout";

interface PlaceholderPageProps {
  eyebrow?: string;
  title: string;
  description: string;
  children?: ReactNode;
}

export function PlaceholderPage({ eyebrow, title, description, children }: PlaceholderPageProps) {
  return (
    <SiteLayout>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-2xl">
          {eyebrow && <p className="font-mono text-xs text-terminal mb-3">{eyebrow}</p>}
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">{title}</h1>
          <p className="mt-4 text-muted-foreground">{description}</p>
        </div>
        {children && <div className="mt-12">{children}</div>}
      </section>
    </SiteLayout>
  );
}
