"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PhoneFrame } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type InteractivePhoneDemoProps = {
  title: string;
  images: string[];
  className?: string;
};

export function InteractivePhoneDemo({
  title,
  images,
  className,
}: InteractivePhoneDemoProps) {
  const [index, setIndex] = useState(0);
  const total = images.length;
  const current = images[index] ?? images[0];

  if (!current) return null;

  function go(delta: number) {
    setIndex((prev) => (prev + delta + total) % total);
  }

  return (
    <div className={cn("flex flex-col items-center gap-5", className)}>
      <PhoneFrame
        src={current}
        alt={`${title} screen ${index + 1}`}
        className="w-full max-w-[240px] sm:max-w-[280px]"
        sizes="280px"
        priority
      />

      <div className="flex items-center gap-3">
        <Button
          type="button"
          variant="outline"
          size="icon"
          aria-label="Previous screen"
          onClick={() => go(-1)}
          disabled={total <= 1}
        >
          <ChevronLeft className="size-4" />
        </Button>
        <p className="min-w-[5.5rem] text-center font-mono text-xs text-muted">
          {index + 1} / {total}
        </p>
        <Button
          type="button"
          variant="outline"
          size="icon"
          aria-label="Next screen"
          onClick={() => go(1)}
          disabled={total <= 1}
        >
          <ChevronRight className="size-4" />
        </Button>
      </div>

      <div className="flex max-w-md flex-wrap justify-center gap-2">
        {images.map((image, i) => (
          <button
            key={image}
            type="button"
            aria-label={`Show screen ${i + 1}`}
            aria-current={i === index}
            onClick={() => setIndex(i)}
            className={cn(
              "size-2.5 rounded-full transition",
              i === index ? "bg-primary scale-110" : "bg-white/20 hover:bg-white/40",
            )}
          />
        ))}
      </div>
    </div>
  );
}
