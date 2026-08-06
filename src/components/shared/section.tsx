import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type SectionProps = ComponentProps<"section"> & {
  id: string;
  contained?: boolean;
};

export function Section({
  id,
  className,
  children,
  contained = true,
  ...props
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "relative scroll-mt-24 py-14 sm:scroll-mt-28 sm:py-20 md:py-24 lg:py-28",
        className,
      )}
      {...props}
    >
      {contained ? (
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 md:px-8 lg:px-10 xl:max-w-7xl">
          {children}
        </div>
      ) : (
        children
      )}
    </section>
  );
}
