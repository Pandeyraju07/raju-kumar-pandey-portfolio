"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { siteConfig } from "@/config/site";
import { GitHubIcon, LinkedInIcon, LeetCodeIcon } from "@/components/shared";
import { cn } from "@/lib/utils";

const items = [
  {
    label: "GitHub",
    href: siteConfig.links.github,
    icon: "github" as const,
  },
  {
    label: "LinkedIn",
    href: siteConfig.links.linkedin,
    icon: "linkedin" as const,
  },
  {
    label: "LeetCode",
    href: siteConfig.links.leetcode,
    icon: "leetcode" as const,
  },
  {
    label: "Email",
    href: siteConfig.links.email,
    icon: "mail" as const,
  },
];

export function FloatingSocialBar({ className }: { className?: string }) {
  return (
    <motion.aside
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.8, duration: 0.5 }}
      className={cn(
        "fixed top-1/2 left-4 z-40 hidden -translate-y-1/2 flex-col gap-2 lg:flex",
        className
      )}
      aria-label="Quick social navigation"
    >
      <div className="flex flex-col gap-1 rounded-2xl border border-border bg-surface/80 p-1.5 shadow-md backdrop-blur-xl">
        {items.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            target={item.href.startsWith("http") ? "_blank" : undefined}
            rel={item.href.startsWith("http") ? "noreferrer" : undefined}
            aria-label={item.label}
            title={item.label}
            className="flex size-9 items-center justify-center rounded-xl text-muted transition-colors hover:bg-primary/10 hover:text-primary"
          >
            {item.icon === "linkedin" && <LinkedInIcon className="size-4" />}
            {item.icon === "github" && <GitHubIcon className="size-4" />}
            {item.icon === "leetcode" && <LeetCodeIcon className="size-4" />}
            {item.icon === "mail" && <Mail className="size-4" />}
          </Link>
        ))}
      </div>
    </motion.aside>
  );
}
