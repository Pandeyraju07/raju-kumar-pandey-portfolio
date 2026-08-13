import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-to-r from-primary to-primary-bright text-white shadow-[0_0_40px_rgba(98,65,232,0.35)] hover:-translate-y-0.5 hover:shadow-[0_0_48px_rgba(98,65,232,0.55)] hover:brightness-110",
        secondary:
          "bg-primary/15 text-foreground border border-primary/35 hover:bg-primary/25 hover:-translate-y-0.5",
        outline:
          "border border-primary/35 bg-white/[0.03] text-foreground backdrop-blur-md hover:border-primary-soft/60 hover:bg-primary/10",
        ghost: "text-muted hover:bg-white/[0.05] hover:text-foreground",
        accent:
          "bg-accent text-background shadow-[0_10px_30px_-12px_rgba(56,189,248,0.55)] hover:-translate-y-0.5 hover:brightness-110",
        link: "rounded-none text-primary-soft underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 px-5 py-2",
        sm: "h-9 px-4 text-xs",
        lg: "h-12 px-7 text-base",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
