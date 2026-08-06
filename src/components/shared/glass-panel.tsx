import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type GlassPanelProps = HTMLAttributes<HTMLDivElement> & {
  intensity?: "soft" | "strong";
};

export function GlassPanel({
  className,
  intensity = "soft",
  ...props
}: GlassPanelProps) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-white/10 shadow-[0_20px_80px_-40px_rgba(0,0,0,0.9)]",
        intensity === "soft"
          ? "bg-white/[0.03] backdrop-blur-xl"
          : "bg-white/[0.06] backdrop-blur-2xl",
        className,
      )}
      {...props}
    />
  );
}
