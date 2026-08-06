import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

type TechChipProps = {
  label: string;
  className?: string;
  tone?: "default" | "secondary" | "accent" | "outline" | "muted";
};

export function TechChip({ label, className, tone = "outline" }: TechChipProps) {
  return (
    <Badge variant={tone} className={cn("font-mono tracking-normal", className)}>
      {label}
    </Badge>
  );
}
