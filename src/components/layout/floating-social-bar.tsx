"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { GitHubIcon, LinkedInIcon } from "@/components/shared";
import { cn } from "@/lib/utils";

const items = [
  {
    label: "LinkedIn",
    href: siteConfig.links.linkedin,
    icon: "linkedin" as const,
  },
  {
    label: "GitHub",
    href: siteConfig.links.github,
    icon: "github" as const,
  },
  {
    label: "Email",
    href: siteConfig.links.email,
    icon: "mail" as const,
  },
  {
    label: "Call",
    href: siteConfig.links.phone,
    icon: "phone" as const,
  },
];

export function FloatingSocialBar({ className }: { className?: string }) {
  return (
    <motion.aside
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1, duration: 0.6 }}
      className={cn(
        "fixed top-1/2 left-3 z-40 hidden -translate-y-1/2 flex-col gap-2 md:flex",
        className,
      )}
      aria-label="Social links"
    >
      <div className="rounded-full border border-white/10 bg-[#0d0d1a]/75 p-2 shadow-[0_20px_50px_-28px_rgba(98,65,232,0.65)] backdrop-blur-xl">
        {items.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            target={item.href.startsWith("http") ? "_blank" : undefined}
            rel={item.href.startsWith("http") ? "noreferrer" : undefined}
            aria-label={item.label}
            className="group mb-1 flex size-10 items-center justify-center rounded-full text-muted transition last:mb-0 hover:bg-primary/20 hover:text-primary-soft"
          >
            {item.icon === "linkedin" ? (
              <LinkedInIcon className="size-4 transition group-hover:scale-110" />
            ) : null}
            {item.icon === "github" ? (
              <GitHubIcon className="size-4 transition group-hover:scale-110" />
            ) : null}
            {item.icon === "mail" ? (
              <Mail className="size-4 transition group-hover:scale-110" />
            ) : null}
            {item.icon === "phone" ? (
              <Phone className="size-4 transition group-hover:scale-110" />
            ) : null}
          </Link>
        ))}
      </div>
    </motion.aside>
  );
}
