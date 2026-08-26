"use client";

import { FloatingSocialBar } from "@/components/layout/floating-social-bar";

export function SiteAtmosphere() {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-grid opacity-30"
      />
      <FloatingSocialBar />
    </>
  );
}
