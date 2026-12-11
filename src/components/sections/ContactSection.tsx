"use client";

import { useState, type FormEvent } from "react";
import {
  Check,
  Code2,
  Copy,
  Download,
  Eye,
  Mail,
  Send,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { PROFILE } from "@/data/portfolio";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useResumeModal } from "@/components/ui/ResumeModalProvider";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

/**
 * Contact section featuring the "Let's build something" CTA,
 * direct contact channels, resume download, and a validated contact form.
 */
export function ContactSection() {
  const { openResume } = useResumeModal();
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) {
      next.name = "Please enter your name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (form.message.trim().length < 10) {
      next.message = "Please include a short message (at least 10 characters).";
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    setStatus("submitting");
    setServerMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await res.json()) as { ok?: boolean; message?: string; error?: string };

      if (!res.ok || !data.ok) {
        setStatus("error");
        setServerMessage(data.error ?? "Unable to send message right now.");
        return;
      }

      setStatus("success");
      setServerMessage(data.message ?? "Thanks! Your message has been received.");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus("error");
      setServerMessage("Network error while sending. You can email me directly below.");
    }
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="studio-container">
        {/* Eyebrow */}
        <div className="mb-12 flex items-center gap-3">
          <span className="font-mono-code text-xs uppercase tracking-[0.25em] text-[var(--accent-cyan)]">
            07 // Contact
          </span>
          <span className="h-px flex-1 bg-[var(--border)]" />
        </div>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: CTA & Social Channels */}
          <div className="space-y-8 lg:col-span-5">
            <div>
              <h2 className="font-display text-4xl font-semibold tracking-tight text-[var(--ink)] sm:text-5xl lg:text-6xl">
                Let&apos;s build{" "}
                <span className="italic font-medium text-[var(--accent-cyan)]">
                  something.
                </span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--ink-muted)]">
                Open to Software Developer opportunities across Pan India, remote teams,
                and relocation. Reach out to discuss backend architecture, full-stack
                engineering, or AI-enabled products.
              </p>
            </div>

            {/* Direct Email + Copy */}
            <div className="glass-card rounded-2xl p-5">
              <p className="font-mono-code text-xs uppercase tracking-wider text-[var(--ink-subtle)]">
                Direct Email
              </p>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-display text-lg font-semibold text-[var(--ink)] transition-colors hover:text-[var(--accent-cyan)]"
                >
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1.5 font-mono-code text-xs text-[var(--ink-muted)] transition-colors hover:border-[var(--accent-cyan)] hover:text-[var(--ink)]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[var(--accent-cyan)]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Social Links */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card glass-card-hover flex items-center justify-between rounded-xl px-4 py-3.5"
              >
                <span className="flex items-center gap-3 text-sm font-medium text-[var(--ink)]">
                  <GithubIcon className="h-4 w-4 text-[var(--accent-cyan)]" aria-hidden="true" />
                  GitHub
                </span>
                <span className="font-mono-code text-xs text-[var(--ink-muted)]">
                  @PriyamJaiswal
                </span>
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card glass-card-hover flex items-center justify-between rounded-xl px-4 py-3.5"
              >
                <span className="flex items-center gap-3 text-sm font-medium text-[var(--ink)]">
                  <LinkedinIcon className="h-4 w-4 text-[var(--accent-cyan)]" aria-hidden="true" />
                  LinkedIn
                </span>
                <span className="font-mono-code text-xs text-[var(--ink-muted)]">
                  priyamjaiswal608
                </span>
              </a>

              <a
                href={PROFILE.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card glass-card-hover flex items-center justify-between rounded-xl px-4 py-3.5"
              >
                <span className="flex items-center gap-3 text-sm font-medium text-[var(--ink)]">
                  <Code2 className="h-4 w-4 text-[var(--accent-violet)]" aria-hidden="true" />
                  LeetCode
                </span>
                <span className="font-mono-code text-xs text-[var(--ink-muted)]">
                  PriyamJaiswal
                </span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <MagneticButton
                variant="secondary"
                type="button"
                onClick={openResume}
                className="w-full justify-center sm:w-auto"
              >
                <Eye className="h-4 w-4 text-[var(--accent-cyan)]" aria-hidden="true" />
                <span>View Resume</span>
              </MagneticButton>

              <a
                href={PROFILE.resumePath}
                download="Priyam_Jaiswal_Resume.pdf"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-xs font-medium text-[var(--ink-muted)] transition-colors hover:border-[var(--accent-cyan)] hover:text-[var(--ink)]"
              >
                <Download className="h-3.5 w-3.5 text-[var(--accent-cyan)]" aria-hidden="true" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>

          {/* Right: Working Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-card space-y-5 rounded-3xl p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono-code text-xs uppercase tracking-wider text-[var(--ink-muted)]"
                  >
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--accent-cyan)] focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-400" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono-code text-xs uppercase tracking-wider text-[var(--ink-muted)]"
                  >
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--accent-cyan)] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-400" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block font-mono-code text-xs uppercase tracking-wider text-[var(--ink-muted)]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Software Developer Role / Collaboration"
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--accent-cyan)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono-code text-xs uppercase tracking-wider text-[var(--ink-muted)]"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about the role, team, or project..."
                  className="w-full resize-y rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--accent-cyan)] focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-400" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <MagneticButton
                  type="submit"
                  variant="primary"
                  disabled={status === "submitting"}
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {status === "submitting" ? "Sending..." : "Send Message"}
                  </span>
                </MagneticButton>

                <a
                  href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                    form.subject || "Portfolio Inquiry"
                  )}`}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink-muted)] underline-offset-4 hover:text-[var(--ink)] hover:underline"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Or open email app</span>
                </a>
              </div>

              {serverMessage && (
                <div
                  role="status"
                  className={`rounded-xl border px-4 py-3 text-sm ${
                    status === "success"
                      ? "border-[var(--accent-cyan)]/40 bg-[var(--badge-bg)] text-[var(--ink)]"
                      : "border-rose-500/40 bg-rose-500/10 text-rose-300"
                  }`}
                >
                  {serverMessage}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
