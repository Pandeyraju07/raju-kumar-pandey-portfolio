import React from "react";
import { cn } from "@/lib/utils";

type RkpMonogramProps = {
  className?: string;
  size?: "sm" | "md" | "lg";
};

export function RkpMonogram({ className, size = "md" }: RkpMonogramProps) {
  const sizeClasses = {
    sm: "size-8 text-xs",
    md: "size-9 text-sm",
    lg: "size-11 text-base",
  };

  return (
    <div
      className={cn(
        "group relative flex items-center justify-center font-mono font-bold tracking-tight rounded-xl border border-border bg-surface-subtle text-foreground shadow-sm transition-all duration-200 hover:border-primary hover:text-primary",
        sizeClasses[size],
        className
      )}
      aria-label="RKP Monogram"
    >
      <span className="relative z-10 flex items-center">
        <span className="text-foreground transition-colors group-hover:text-primary">RK</span>
        <span className="text-primary font-light">P</span>
      </span>
      <span
        className="absolute inset-0 rounded-xl bg-primary/10 opacity-0 transition-opacity group-hover:opacity-100"
        aria-hidden="true"
      />
    </div>
  );
}
