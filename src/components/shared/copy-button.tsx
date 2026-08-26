"use client";

import * as React from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

type CopyButtonProps = {
  text: string;
  label?: string;
  className?: string;
  variant?: "badge" | "button" | "icon";
};

export function CopyButton({
  text,
  label,
  className,
  variant = "badge",
}: CopyButtonProps) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback if clipboard API is not available
      const textArea = document.createElement("textarea");
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (variant === "icon") {
    return (
      <button
        type="button"
        onClick={handleCopy}
        className={cn(
          "inline-flex size-8 items-center justify-center rounded-lg border border-border bg-surface text-muted transition-colors hover:border-primary hover:text-foreground focus:outline-none focus:ring-2 focus:ring-ring",
          className
        )}
        aria-label={copied ? "Copied" : "Copy to clipboard"}
        title={copied ? "Copied!" : "Copy"}
      >
        {copied ? <Check className="size-3.5 text-success" /> : <Copy className="size-3.5" />}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1 text-xs font-mono text-muted transition-all hover:border-primary hover:text-foreground focus:outline-none focus:ring-2 focus:ring-ring",
        copied && "border-success/40 bg-success/10 text-success",
        className
      )}
      aria-label={copied ? "Copied to clipboard" : `Copy ${label || text}`}
    >
      {copied ? (
        <>
          <Check className="size-3.5 text-success animate-in fade-in zoom-in-75 duration-200" />
          <span className="font-sans font-medium text-success">Copied!</span>
        </>
      ) : (
        <>
          <Copy className="size-3.5 text-muted-dim" />
          <span>{label || text}</span>
        </>
      )}
    </button>
  );
}
