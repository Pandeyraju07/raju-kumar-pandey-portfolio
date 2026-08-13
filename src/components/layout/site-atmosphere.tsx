"use client";

import dynamic from "next/dynamic";
import { FloatingSocialBar } from "@/components/layout/floating-social-bar";

const FlowFieldBackground = dynamic(
  () =>
    import("@/components/ui/flow-field-background").then(
      (mod) => mod.FlowFieldBackground,
    ),
  { ssr: false },
);

export function SiteAtmosphere() {
  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-0">
        <FlowFieldBackground
          color="#818cf8"
          particleCount={1600}
          speed={0.9}
          trailOpacity={0.1}
          bgColor="7,7,17"
        />
      </div>
      <FloatingSocialBar />
    </>
  );
}
