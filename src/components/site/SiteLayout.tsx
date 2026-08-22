import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { useIsAcademy } from "@/hooks/useSiteContext";

export function SiteLayout({ children }: { children: ReactNode }) {
  const isAcademy = useIsAcademy();

  return (
    <div
      className={`flex min-h-screen flex-col transition-colors duration-300 ${
        isAcademy ? "theme-academy bg-background text-foreground" : "theme-service"
      }`}
    >
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
