import type { ReactNode } from "react";
import dynamic from "next/dynamic";
import { Navbar } from "@/components/layout/navbar";
import { ScrollProgress } from "@/components/layout/scroll-progress";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";
import { CursorGlow } from "@/components/layout/cursor-glow";
import { PageLoader } from "@/components/layout/page-loader";
import { FloatingSocialBar } from "@/components/layout/floating-social-bar";

const FlowFieldBackground = dynamic(
  () =>
    import("@/components/ui/flow-field-background").then(
      (mod) => mod.FlowFieldBackground,
    ),
  { ssr: false },
);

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
      <div className="pointer-events-none fixed inset-0 z-0">
        <FlowFieldBackground
          color="#818cf8"
          particleCount={1600}
          speed={0.9}
          trailOpacity={0.1}
          bgColor="7,7,17"
        />
      </div>
      <Navbar />
      <FloatingSocialBar />
      <CursorGlow />
      <div id="main-content" className="relative z-10">
        {children}
      </div>
    </SmoothScrollProvider>
  );
}
