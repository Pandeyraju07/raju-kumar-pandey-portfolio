import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

type BrowserFrameProps = {
  src: string;
  alt: string;
  url?: string;
  className?: string;
  priority?: boolean;
};

export function BrowserFrame({
  src,
  alt,
  url = "https://emerald.internal/console",
  className,
  priority = false,
}: BrowserFrameProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-border bg-surface shadow-lg transition-all",
        className
      )}
    >
      {/* Browser chrome header */}
      <div className="flex h-9 items-center gap-2 border-b border-border bg-surface-subtle px-3 text-xs text-muted">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-red-400/80" />
          <span className="size-2.5 rounded-full bg-amber-400/80" />
          <span className="size-2.5 rounded-full bg-emerald-400/80" />
        </div>
        <div className="mx-auto flex h-5 max-w-[260px] flex-1 items-center justify-center truncate rounded bg-background px-2 font-mono text-[10px] text-muted">
          <span className="text-muted-dim mr-1">https://</span>
          <span className="truncate">{url.replace("https://", "")}</span>
        </div>
      </div>

      {/* Content image */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-background">
        <Image
          src={src}
          alt={alt}
          fill
          unoptimized
          priority={priority}
          className="object-cover object-top"
          sizes="(max-width: 768px) 100vw, 800px"
        />
      </div>
    </div>
  );
}
