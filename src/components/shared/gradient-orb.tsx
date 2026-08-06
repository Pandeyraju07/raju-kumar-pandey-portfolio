import { cn } from "@/lib/utils";

type GradientOrbProps = {
  className?: string;
  color?: "primary" | "secondary" | "accent";
};

const colorMap = {
  primary: "bg-primary/30",
  secondary: "bg-secondary/25",
  accent: "bg-accent/25",
} as const;

export function GradientOrb({ className, color = "primary" }: GradientOrbProps) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute size-72 rounded-full blur-3xl",
        colorMap[color],
        className,
      )}
    />
  );
}
