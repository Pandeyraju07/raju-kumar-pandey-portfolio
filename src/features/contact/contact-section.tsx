"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { z } from "zod";
import { Loader2, Send } from "lucide-react";
import { SECTION_IDS, SOCIAL_LINKS } from "@/constants";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  GlassPanel,
  GitHubIcon,
  LinkedInIcon,
  Reveal,
  Section,
  SectionHeading,
} from "@/components/shared";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Enter a valid email"),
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
        `Name: ${parsed.data.name}`,
        `Email: ${parsed.data.email}`,
        "",
        parsed.data.message,
      ].join("\n");
      mailto.searchParams.set("subject", parsed.data.subject);
      mailto.searchParams.set("body", body);
      window.location.href = mailto.toString();
      setStatus("success");
      setForm(initialState);
    } catch {
      setStatus("error");
    }
  }

  return (
    <Section id={SECTION_IDS.contact} className="border-t border-white/5">
      <SectionHeading
        id={`${SECTION_IDS.contact}-heading`}
        eyebrow="Contact"
        title="Let’s build something excellent"
        description="Open to Java Backend, Spring Boot, and Android opportunities. Send a note — I’ll respond thoughtfully."
      />

      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <GlassPanel intensity="strong" className="h-full p-6 sm:p-8">
            <p className="font-heading text-xl font-semibold text-foreground">
              Direct channels
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Prefer email or LinkedIn for opportunities. GitHub is the best place to
              review code and contributions.
            </p>

            <div className="mt-8 space-y-3">
              <ContactLink href={siteConfig.links.email} label="Email" value={siteConfig.creator.email} />
              <ContactLink
                href={siteConfig.links.linkedin}
                label="LinkedIn"
                value="raju-kumar-pandey"
              />
              <ContactLink
                href={siteConfig.links.github}
                label="GitHub"
                value="Pandeyraju07"
              />
              <ContactLink
                href={siteConfig.links.phone}
                label="Phone"
                value={siteConfig.creator.phone}
              />
            </div>

            <div className="mt-8 flex gap-3">
              <Link
                href={siteConfig.links.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="rounded-full border border-white/10 p-3 text-muted transition hover:text-foreground"
              >
                <GitHubIcon className="size-4" />
              </Link>
              <Link
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="rounded-full border border-white/10 p-3 text-muted transition hover:text-foreground"
              >
                <LinkedInIcon className="size-4" />
              </Link>
            </div>
          </GlassPanel>
        </Reveal>

        <Reveal delay={0.08}>
          <GlassPanel className="animated-gradient-border p-6 sm:p-8">
            <form className="space-y-5" onSubmit={onSubmit} noValidate>
              <Field
                id="name"
                label="Name"
                error={errors.name}
                value={form.name}
                onChange={(value) => updateField("name", value)}
                placeholder="Your name"
              />
              <Field
                id="email"
                label="Email"
                type="email"
                error={errors.email}
                value={form.email}
                onChange={(value) => updateField("email", value)}
                placeholder="you@company.com"
              />
              <Field
                id="subject"
                label="Subject"
                error={errors.subject}
                value={form.subject}
                onChange={(value) => updateField("subject", value)}
                placeholder="Opportunity / collaboration"
              />
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  value={form.message}
                  onChange={(event) => updateField("message", event.target.value)}
                  placeholder="Tell me about the role, team, or problem space..."
                  aria-invalid={Boolean(errors.message)}
                />
                {errors.message ? (
                  <p className="text-xs text-red-400">{errors.message}</p>
                ) : null}
              </div>

              <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={status === "loading"}>
                {status === "loading" ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Sending
                  </>
                ) : (
                  <>
                    <Send className="size-4" />
                    Send message
                  </>
                )}
              </Button>

              {status === "success" ? (
                <p className="text-sm text-success" role="status">
                  Opening your email client with the message drafted.
                </p>
              ) : null}
              {status === "error" && Object.keys(errors).length === 0 ? (
                <p className="text-sm text-red-400" role="alert">
                  Something went wrong. Please email me directly.
                </p>
              ) : null}

              <p className="text-xs text-muted">
                Social: {SOCIAL_LINKS.map((link) => link.label).join(" · ")}
              </p>
            </form>
          </GlassPanel>
        </Reveal>
      </div>
    </Section>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  placeholder,
  error,
  type = "text",
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  error?: string;
  type?: string;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
      />
      {error ? <p className="text-xs text-red-400">{error}</p> : null}
    </div>
  );
}

function ContactLink({
  href,
  label,
  value,
}: {
  href: string;
  label: string;
  value: string;
}) {
  return (
    <Link
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
      className="block rounded-2xl border border-white/8 bg-background/30 px-4 py-3 transition hover:border-primary/30"
    >
      <p className="text-xs tracking-wide text-muted uppercase">{label}</p>
      <p className="mt-1 break-all text-sm text-foreground">{value}</p>
    </Link>
  );
}
