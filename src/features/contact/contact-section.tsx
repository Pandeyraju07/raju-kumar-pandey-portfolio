"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { z } from "zod";
import { Loader2, Send, FileDown, CheckCircle2 } from "lucide-react";
import { SECTION_IDS } from "@/constants";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Reveal,
  Section,
  SectionHeading,
  CopyButton,
} from "@/components/shared";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  subject: z.string().min(3, "Subject must be at least 3 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const initialState: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export function ContactSection() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = contactSchema.safeParse(form);

    if (!parsed.success) {
      const fieldErrors: Partial<Record<keyof FormState, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string") {
          fieldErrors[key as keyof FormState] = issue.message;
        }
      }
      setErrors(fieldErrors);
      setStatus("error");
      return;
    }

    setStatus("loading");

    try {
      const mailto = new URL(siteConfig.links.email);
      const body = [
        `From: ${parsed.data.name} (${parsed.data.email})`,
        "",
        parsed.data.message,
      ].join("\n");
      mailto.searchParams.set("subject", `[Portfolio Inquiry] ${parsed.data.subject}`);
      mailto.searchParams.set("body", body);
      window.location.href = mailto.toString();
      setStatus("success");
      setForm(initialState);
    } catch {
      setStatus("error");
    }
  }

  return (
    <Section id={SECTION_IDS.contact} className="border-t border-border">
      <SectionHeading
        id={`${SECTION_IDS.contact}-heading`}
        eyebrow="Get In Touch"
        title="Let�s build something reliable."
        description="Open to Java Backend, Spring Boot, Distributed Systems, and Android engineering roles."
      />

      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <div className="flex h-full flex-col justify-between rounded-2xl border border-border bg-surface p-6 shadow-sm sm:p-8">
            <div>
              <h3 className="font-heading text-xl font-bold text-foreground">
                Start a Conversation
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
                Whether you have an enterprise opening, need a technical deep dive into my projects, or want to discuss backend systems architecture, I�d love to connect.
              </p>

              <div className="mt-6 space-y-3">
                <div className="flex items-center justify-between rounded-xl border border-border bg-surface-subtle p-3.5">
                  <div>
                    <span className="font-mono text-[10px] uppercase text-muted-dim block">
                      Email Address
                    </span>
                    <p className="mt-0.5 text-xs font-semibold text-foreground">
                      {siteConfig.creator.email}
                    </p>
                  </div>
                  <CopyButton text={siteConfig.creator.email} label="Copy" />
                </div>

                <div className="flex items-center justify-between rounded-xl border border-border bg-surface-subtle p-3.5">
                  <div>
                    <span className="font-mono text-[10px] uppercase text-muted-dim block">
                      LinkedIn
                    </span>
                    <p className="mt-0.5 text-xs font-semibold text-foreground">
                      linkedin.com/in/raju-kumar-pandey
                    </p>
                  </div>
                  <Button asChild variant="outline" size="sm">
                    <Link href={siteConfig.links.linkedin} target="_blank" rel="noreferrer">
                      Connect
                    </Link>
                  </Button>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-border bg-surface-subtle p-3.5">
                  <div>
                    <span className="font-mono text-[10px] uppercase text-muted-dim block">
                      GitHub
                    </span>
                    <p className="mt-0.5 text-xs font-semibold text-foreground">
                      github.com/Pandeyraju07
                    </p>
                  </div>
                  <Button asChild variant="outline" size="sm">
                    <Link href={siteConfig.links.github} target="_blank" rel="noreferrer">
                      View Code
                    </Link>
                  </Button>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-border bg-surface-subtle p-3.5">
                  <div>
                    <span className="font-mono text-[10px] uppercase text-muted-dim block">
                      LeetCode
                    </span>
                    <p className="mt-0.5 text-xs font-semibold text-foreground">
                      leetcode.com/u/pandeyraju071
                    </p>
                  </div>
                  <Button asChild variant="outline" size="sm">
                    <Link href={siteConfig.links.leetcode} target="_blank" rel="noreferrer">
                      300+ Solved
                    </Link>
                  </Button>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-border pt-6">
              <Button asChild variant="default" size="lg" className="w-full gap-2">
                <Link href={siteConfig.links.resume} target="_blank" rel="noreferrer">
                  <FileDown className="size-4" />
                  <span>Download Verified Resume</span>
                </Link>
              </Button>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm sm:p-8">
            <h3 className="font-heading text-lg font-bold text-foreground">
              Send a Direct Message
            </h3>
            <p className="mt-1 text-xs text-muted">
              Fill in your details below to open a pre-drafted message directly in your mail client.
            </p>

            <form className="mt-6 space-y-4" onSubmit={onSubmit} noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="name" className="text-xs font-medium">
                    Your Name
                  </Label>
                  <Input
                    id="name"
                    value={form.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    placeholder="e.g. Hiring Manager / Recruiter"
                    className="rounded-xl bg-surface-subtle"
                    aria-invalid={Boolean(errors.name)}
                  />
                  {errors.name && <p className="text-[11px] text-red-500">{errors.name}</p>}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="email" className="text-xs font-medium">
                    Work Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    placeholder="you@company.com"
                    className="rounded-xl bg-surface-subtle"
                    aria-invalid={Boolean(errors.email)}
                  />
                  {errors.email && <p className="text-[11px] text-red-500">{errors.email}</p>}
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="subject" className="text-xs font-medium">
                  Opportunity or Subject
                </Label>
                <Input
                  id="subject"
                  value={form.subject}
                  onChange={(e) => updateField("subject", e.target.value)}
                  placeholder="Java Backend Engineer Role / Project Consultation"
                  className="rounded-xl bg-surface-subtle"
                  aria-invalid={Boolean(errors.subject)}
                />
                {errors.subject && <p className="text-[11px] text-red-500">{errors.subject}</p>}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="message" className="text-xs font-medium">
                  Message Details
                </Label>
                <Textarea
                  id="message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => updateField("message", e.target.value)}
                  placeholder="Tell me about the engineering team, tech stack, and role responsibilities..."
                  className="rounded-xl bg-surface-subtle"
                  aria-invalid={Boolean(errors.message)}
                />
                {errors.message && <p className="text-[11px] text-red-500">{errors.message}</p>}
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full gap-2 sm:w-auto"
                disabled={status === "loading"}
              >
                {status === "loading" ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    <span>Preparing Draft...</span>
                  </>
                ) : (
                  <>
                    <Send className="size-4" />
                    <span>Send Message</span>
                  </>
                )}
              </Button>

              {status === "success" && (
                <div className="flex items-center gap-2 rounded-xl bg-success/10 p-3 text-xs text-success">
                  <CheckCircle2 className="size-4 shrink-0" />
                  <span>Your email client is opening with your formatted message.</span>
                </div>
              )}
            </form>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
