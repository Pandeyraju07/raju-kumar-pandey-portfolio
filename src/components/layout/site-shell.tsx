import type { ReactNode } from "react";
import { Navbar } from "@/components/layout/navbar";
import { ScrollProgress } from "@/components/layout/scroll-progress";
import { SmoothScrollProvider, ThemeProvider } from "@/components/providers";
import { CursorGlow } from "@/components/layout/cursor-glow";
import { PageLoader } from "@/components/layout/page-loader";
import { SiteAtmosphere } from "@/components/layout/site-atmosphere";

type SiteShellProps = {
  children: ReactNode;
};

export function SiteShell({ children }: SiteShellProps) {
  return (
    <ThemeProvider defaultTheme="dark">
      <SmoothScrollProvider>
        <a
          href="#main-content"
          className="fixed top-4 left-4 z-[70] -translate-y-16 rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-white opacity-0 transition-transform focus:translate-y-0 focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring"
        >
          Skip to content
        </a>
        <PageLoader />
        <ScrollProgress />
        <SiteAtmosphere />
        <Navbar />
        <CursorGlow />
        <div id="main-content" className="relative z-10">
          {children}
        </div>
      </SmoothScrollProvider>
    </ThemeProvider>
  );
}
