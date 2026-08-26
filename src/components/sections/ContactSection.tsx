import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Check, Copy, FileText, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { GithubIcon, LinkedinIcon } from '../ui/Icons';

interface ContactSectionProps {
  onOpenResume?: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenResume }) => {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleCopy = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="py-20 md:py-32 max-w-6xl mx-auto px-4 sm:px-6">
      {/* Section Number & Eyebrow */}
      <div className="flex items-center gap-3 mb-6">
        <span className="font-mono text-xs font-bold text-[var(--brand-accent)]">08</span>
        <span className="w-8 h-px bg-[var(--brand-accent)]" />
        <span className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
          CONTACT & COLLABORATION
        </span>
      </div>

      <div className="space-y-4 mb-14">
        <h2 className="font-heading text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[var(--text-primary)]">
          Let's build something reliable.
        </h2>
        <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-2xl font-normal">
          Open to full-time Java Backend, Spring Boot distributed systems, and Android engineering roles.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        {/* Left Column: Direct Communication Channels */}
        <div className="lg:col-span-5 space-y-6">
          {/* Quick Copy Email Box */}
          <div
            onClick={handleCopy}
            className="p-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--brand-accent)] cursor-pointer transition-all duration-200 group flex items-center justify-between shadow-sm"
            data-cursor="copy"
          >
            <div className="flex items-center gap-3.5">
              <div className="p-2.5 rounded-xl bg-[var(--brand-accent-subtle)] border border-[var(--brand-accent)]/20 text-[var(--brand-accent)]">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <p className="font-mono text-[10px] text-[var(--text-muted)] uppercase tracking-wider">
                  DIRECT EMAIL
                </p>
                <p className="font-mono text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--brand-accent)] transition-colors">
                  {PROFILE.email}
                </p>
              </div>
            </div>

            <button
              className="p-2 rounded-lg bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] text-[var(--text-secondary)] group-hover:text-[var(--brand-accent)]"
              aria-label="Copy email"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>

          {/* Phone & Location Channels */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href={`tel:${PROFILE.phone}`}
              className="p-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--brand-accent)] transition-colors flex items-center gap-3"
            >
              <Phone className="w-4 h-4 text-[var(--brand-accent)]" />
              <div>
                <p className="font-mono text-[9px] text-[var(--text-muted)] uppercase">PHONE</p>
                <p className="text-xs font-mono font-medium text-[var(--text-primary)] mt-0.5">
                  {PROFILE.phone}
                </p>
              </div>
            </a>

            <div className="p-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] flex items-center gap-3">
              <MapPin className="w-4 h-4 text-[var(--brand-accent)]" />
              <div>
                <p className="font-mono text-[9px] text-[var(--text-muted)] uppercase">LOCATION</p>
                <p className="text-xs font-medium text-[var(--text-primary)] mt-0.5">
                  {PROFILE.location}
                </p>
              </div>
            </div>
          </div>

          {/* Social Links Row */}
          <div className="flex flex-wrap gap-2.5 pt-2">
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs font-mono text-[var(--text-primary)] hover:border-[var(--brand-accent)] transition-colors"
              data-cursor="open"
            >
              <LinkedinIcon className="w-3.5 h-3.5 text-[var(--brand-accent)]" />
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3 h-3 text-[var(--text-muted)]" />
            </a>

            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs font-mono text-[var(--text-primary)] hover:border-[var(--brand-accent)] transition-colors"
              data-cursor="open"
            >
              <GithubIcon className="w-3.5 h-3.5 text-[var(--brand-accent)]" />
              <span>GitHub</span>
              <ArrowUpRight className="w-3 h-3 text-[var(--text-muted)]" />
            </a>

            <button
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs font-mono text-[var(--text-primary)] hover:border-[var(--brand-accent)] transition-colors"
              data-cursor="open"
            >
              <FileText className="w-3.5 h-3.5 text-[var(--brand-accent)]" />
              <span>Resume</span>
              <ArrowUpRight className="w-3 h-3 text-[var(--text-muted)]" />
            </button>
          </div>
        </div>

        {/* Right Column: High-End Contact Form */}
        <div className="lg:col-span-7 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 md:p-10 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="block font-mono text-xs text-[var(--text-muted)] uppercase tracking-wider">
                  YOUR NAME
                </label>
                <input
                  type="text"
                  required
                  placeholder="Engineering Leader / Recruiter"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/60 focus:outline-none focus:border-[var(--brand-accent)] transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label className="block font-mono text-xs text-[var(--text-muted)] uppercase tracking-wider">
                  EMAIL ADDRESS
                </label>
                <input
                  type="email"
                  required
                  placeholder="name@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/60 focus:outline-none focus:border-[var(--brand-accent)] transition-colors"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block font-mono text-xs text-[var(--text-muted)] uppercase tracking-wider">
                SUBJECT / POSITION SCOPE
              </label>
              <input
                type="text"
                required
                placeholder="Backend Engineering Opportunity / System Architecture"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/60 focus:outline-none focus:border-[var(--brand-accent)] transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label className="block font-mono text-xs text-[var(--text-muted)] uppercase tracking-wider">
                MESSAGE DETAILS
              </label>
              <textarea
                rows={4}
                required
                placeholder="Describe team focus, tech stack, and scope..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/60 focus:outline-none focus:border-[var(--brand-accent)] transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitted}
              className="w-full py-3.5 rounded-xl bg-[var(--text-primary)] text-[var(--bg-main)] font-medium text-sm hover:opacity-90 transition-opacity shadow-sm flex items-center justify-center gap-2 disabled:opacity-75"
            >
              {submitted ? (
                <>
                  <Check className="w-4 h-4 text-emerald-500" />
                  <span>Message Sent Successfully</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>START A CONVERSATION</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
