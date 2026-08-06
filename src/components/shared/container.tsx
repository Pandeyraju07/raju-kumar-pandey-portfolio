import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type ContainerProps = HTMLAttributes<HTMLDivElement> & {
  as?: "div" | "section" | "main" | "article";
  width?: "default" | "narrow" | "wide";
};

const widthMap = {
  narrow: "max-w-3xl",
  default: "max-w-6xl xl:max-w-7xl",
  wide: "max-w-7xl 2xl:max-w-[88rem]",
} as const;

export function Container({
  as: Comp = "div",
  width = "default",
  className,
  ...props
}: ContainerProps) {
  return (
    <Comp
      className={cn(
        "mx-auto w-full px-4 sm:px-6 md:px-8 lg:px-10",
        widthMap[width],
        className,
      )}
      {...props}
    />
  );
}
