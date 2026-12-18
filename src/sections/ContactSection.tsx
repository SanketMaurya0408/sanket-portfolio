"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Github,
  Info,
  Linkedin,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { Reveal, SectionHeading } from "@/components/MotionPrimitives";
import { SpotlightCard } from "@/components/SpotlightCard";
import { useClipboard } from "@/hooks/useClipboard";

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmissionState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "sent_via_service"; summary: string }
  | { status: "validated_no_backend"; mailtoHref: string; formattedText: string }
  | { status: "error"; message: string };

const INITIAL_VALUES: FormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  }
  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (values.subject.trim().length < 3) {
    errors.subject = "Please add a short subject (at least 3 characters).";
  }
  if (values.message.trim().length < 15) {
    errors.message = "Please include at least 15 characters in your message.";
  }
  return errors;
}

export function ContactSection() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submission, setSubmission] = useState<SubmissionState>({ status: "idle" });
  const { copied: copiedPhone, copy: copyPhone } = useClipboard(2000);
  const { copied: copiedEmail, copy: copyEmail } = useClipboard(2000);
  const { copied: copiedMessage, copy: copyMessage } = useClipboard(2000);

  const handleCopyPhone = () => copyPhone(PROFILE.phone);
  const handleCopyEmail = () => copyEmail(PROFILE.email);
  const handleCopyFormattedMessage = (text: string) => copyMessage(text);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const honeypot = String(new FormData(e.currentTarget).get("website") ?? "");
    const validationErrors = validateForm(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmission({ status: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, website: honeypot }),
      });

      const payload = (await response.json()) as {
        ok: boolean;
        delivered?: boolean;
        errors?: FormErrors;
        message?: string;
      };

      if (!response.ok || !payload.ok) {
        if (payload.errors) setErrors(payload.errors);
        setSubmission({
          status: "error",
          message: payload.message ?? "Could not validate your inquiry. Please check the fields.",
        });
        return;
      }

      if (payload.delivered) {
        setSubmission({
          status: "sent_via_service",
          summary: "Thanks! Your message was sent. I'll reply to the email address you provided.",
        });
        setValues(INITIAL_VALUES);
        return;
      }

      const subject = encodeURIComponent(values.subject.trim());
      const bodyText = `Hi Sanket,\n\n${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`;
      const mailtoHref = `mailto:${PROFILE.email}?subject=${subject}&body=${encodeURIComponent(bodyText)}`;

      setSubmission({
        status: "validated_no_backend",
        mailtoHref,
        formattedText: `To: ${PROFILE.email}\nSubject: ${values.subject.trim()}\n\n${bodyText}`,
      });
    } catch {
      setSubmission({
        status: "error",
        message: "Unable to send right now. Please email me directly.",
      });
    }
  };

  return (
    <section
      id="contact"
      className="relative mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6 sm:py-28"
    >
      <SectionHeading
        eyebrow="Contact"
        title="Let's connect on AI, full-stack systems, or opportunities."
        description="Reach out directly via email, GitHub, or LinkedIn, or send me a message using the form below."
      />

      <div className="mt-12 grid gap-8 lg:grid-cols-12">
        {/* Direct Channels */}
        <Reveal className="min-w-0 lg:col-span-5">
          <SpotlightCard className="flex h-full min-w-0 flex-col justify-between overflow-hidden rounded-3xl p-5 sm:p-8">
            <div className="min-w-0">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-blue-400">
                Direct Channels
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#99a5bd]">
                Open to AI Engineering, Machine Learning, and Full-Stack Software roles or meaningful technical collaborations.
              </p>

              <div className="mt-6 space-y-3.5">
                {/* Phone Card */}
                <div className="min-w-0 overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] p-3.5 sm:p-4">
                  <div className="flex min-w-0 items-center justify-between gap-2">
                    <div className="flex min-w-0 flex-1 items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-teal-400/30 bg-teal-500/10 text-teal-300">
                        <Phone className="h-4 w-4" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                          Phone
                        </p>
                        <a
                          href={PROFILE.phoneHref}
                          className="block truncate text-sm font-medium text-white hover:text-teal-300"
                        >
                          {PROFILE.phone}
                        </a>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopyPhone}
                      aria-label="Copy phone number"
                      className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 font-mono text-[11px] text-slate-300 transition-colors hover:border-teal-400/40 hover:text-white"
                    >
                      {copiedPhone ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-400" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Email Card */}
                <div className="min-w-0 overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] p-3.5 sm:p-4">
                  <div className="flex min-w-0 items-center justify-between gap-2">
                    <div className="flex min-w-0 flex-1 items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-400/30 bg-blue-500/10 text-blue-400">
                        <Mail className="h-4 w-4" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                          Email
                        </p>
                        <a
                          href={`mailto:${PROFILE.email}`}
                          className="block truncate text-sm font-medium text-white hover:text-blue-300"
                        >
                          {PROFILE.email}
                        </a>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 font-mono text-[11px] text-slate-300 transition-colors hover:border-blue-400/40 hover:text-white"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-400" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* GitHub Card */}
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-w-0 items-center justify-between gap-3 overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] p-3.5 transition-colors hover:border-blue-400/30 hover:bg-white/[0.04] sm:p-4"
                >
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-white">
                      <Github className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        GitHub
                      </p>
                      <p className="truncate text-sm font-medium text-white">
                        github.com/{PROFILE.githubUsername}
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-slate-500" />
                </a>

                {/* LinkedIn Card */}
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-w-0 items-center justify-between gap-3 overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] p-3.5 transition-colors hover:border-violet-400/30 hover:bg-white/[0.04] sm:p-4"
                >
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-400/30 bg-violet-500/10 text-violet-400">
                      <Linkedin className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        LinkedIn
                      </p>
                      <p className="truncate text-sm font-medium text-white">
                        {PROFILE.linkedinDisplay}
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-slate-500" />
                </a>
              </div>
            </div>

            <p className="mt-6 border-t border-white/[0.08] pt-5 font-mono text-[11px] text-slate-400">
              Based in {PROFILE.location} &middot; Replies via {PROFILE.email}
            </p>
          </SpotlightCard>
        </Reveal>

        {/* Contact Form */}
        <Reveal delay={0.06} className="min-w-0 lg:col-span-7">
          <SpotlightCard accent="violet" className="min-w-0 overflow-hidden rounded-3xl p-5 sm:p-8">
            <form onSubmit={handleSubmit} noValidate>
              {/* Honeypot field: hidden from people, filled in by simple spam bots. */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] uppercase tracking-wider text-slate-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    maxLength={100}
                    value={values.name}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    placeholder="Alex Rivera"
                    className="mt-2 w-full rounded-xl border border-white/10 bg-[#070a11] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-blue-400/60 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                  {errors.name ? (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1 text-xs text-rose-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] uppercase tracking-wider text-slate-300"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    maxLength={254}
                    value={values.email}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, email: e.target.value }));
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-xl border border-white/10 bg-[#070a11] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-blue-400/60 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                  {errors.email ? (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1 text-xs text-rose-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-[11px] uppercase tracking-wider text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  maxLength={160}
                  value={values.subject}
                  onChange={(e) => {
                    setValues((prev) => ({ ...prev, subject: e.target.value }));
                    if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                  }}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? "contact-subject-error" : undefined}
                  placeholder="AI Engineering Opportunity / Collaboration"
                  className="mt-2 w-full rounded-xl border border-white/10 bg-[#070a11] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-blue-400/60 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
                {errors.subject ? (
                  <p
                    id="contact-subject-error"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1 text-xs text-rose-400"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    {errors.subject}
                  </p>
                ) : null}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] uppercase tracking-wider text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  maxLength={3000}
                  value={values.message}
                  onChange={(e) => {
                    setValues((prev) => ({ ...prev, message: e.target.value }));
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  placeholder="Share details about the role, project, or question..."
                  className="mt-2 w-full resize-y rounded-xl border border-white/10 bg-[#070a11] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-blue-400/60 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
                {errors.message ? (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1 text-xs text-rose-400"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    {errors.message}
                  </p>
                ) : null}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <motion.button
                  type="submit"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.99 }}
                  disabled={submission.status === "submitting"}
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-400/35 bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_12px_30px_-10px_rgba(59,130,246,0.5)] transition-all hover:brightness-110 disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <Send className="h-4 w-4" />
                  {submission.status === "submitting" ? "Sending..." : "Send Message"}
                </motion.button>

                <span className="font-mono text-[11px] text-slate-400">
                  Sent directly, or opens in your email app as a fallback
                </span>
              </div>

              {/* Honest result feedback */}
              {submission.status === "sent_via_service" ? (
                <div
                  role="status"
                  className="mt-6 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-4 text-sm text-emerald-200"
                >
                  <p className="flex items-center gap-2 font-semibold">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    {submission.summary}
                  </p>
                </div>
              ) : null}

              {submission.status === "validated_no_backend" ? (
                <div
                  role="status"
                  className="mt-6 rounded-2xl border border-blue-400/30 bg-blue-500/10 p-4 text-xs leading-relaxed text-slate-200 sm:text-sm"
                >
                  <p className="flex items-center gap-2 font-semibold text-blue-300">
                    <Info className="h-4 w-4 shrink-0" />
                    Your message is ready — one last step to send it.
                  </p>
                  <p className="mt-1.5 text-xs text-slate-300">
                    Direct sending isn&apos;t switched on for this site yet, so nothing was transmitted. Open your email app with the message pre-filled, or copy it below:
                  </p>
                  <div className="mt-3.5 flex flex-wrap gap-2.5">
                    <a
                      href={submission.mailtoHref}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-500"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Open Email Client
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopyFormattedMessage(submission.formattedText)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2 text-xs font-medium text-slate-100 hover:bg-white/[0.1]"
                    >
                      {copiedMessage ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                          Copied Draft
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy Formatted Message
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ) : null}

              {submission.status === "error" ? (
                <div
                  role="alert"
                  className="mt-6 rounded-2xl border border-rose-400/30 bg-rose-500/10 p-4 text-xs text-rose-200"
                >
                  <p className="flex items-center gap-2 font-medium">
                    <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
                    {submission.message}
                  </p>
                </div>
              ) : null}
            </form>
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  );
}
