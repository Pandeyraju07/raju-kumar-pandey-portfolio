import type { ReactNode } from "react";
import { Navbar } from "@/components/layout/navbar";
import { ScrollProgress } from "@/components/layout/scroll-progress";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";
import { CursorGlow } from "@/components/layout/cursor-glow";
import { PageLoader } from "@/components/layout/page-loader";

type SiteShellProps = {
  children: ReactNode;
};

export function SiteShell({ children }: SiteShellProps) {
  return (
    <SmoothScrollProvider>
      <a
        href="#main-content"
        className="fixed top-4 left-4 z-[70] -translate-y-16 rounded-full bg-primary px-4 py-2 text-sm text-white opacity-0 transition focus:translate-y-0 focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring"
      >
        Skip to content
      </a>
      <PageLoader />
      <ScrollProgress />
      <Navbar />
      <CursorGlow />
      <div id="main-content">{children}</div>
    </SmoothScrollProvider>
  );
}
