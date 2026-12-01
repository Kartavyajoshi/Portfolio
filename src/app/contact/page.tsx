"use client";

import React, { useState } from "react";
import { ArrowUpRight, Send, Check, Copy, Shield, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { Reveal } from "@/components/ui/MotionPrimitives";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    interest: "OT & IT VAPT Assessment",
    subject: "",
    message: "",
    honeypot: "",
  });

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(siteConfig.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.honeypot) return;

    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setError("Please fill in all required fields.");
      return;
    }

    if (!formData.email.includes("@")) {
      setError("Please provide a valid email address.");
      return;
    }

    setError("");
    setSubmitted(true);

    const mailtoSubject = encodeURIComponent(`[INQUIRY: ${formData.interest}] ${formData.subject}`);
    const mailtoBody = encodeURIComponent(
      `NAME: ${formData.name}\nEMAIL: ${formData.email}\nTOPIC: ${formData.interest}\n\nMESSAGE:\n${formData.message}`
    );
    window.location.href = `mailto:${siteConfig.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
  };

  return (
    <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 py-12 md:py-16 space-y-10">
      <Reveal>
        <header className="space-y-3 border-b border-[var(--border)] pb-8">
          <div className="text-xs font-semibold text-[var(--accent)] uppercase tracking-wider">
            Direct Contact
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold text-[var(--ink)] tracking-tight">
            Get in Touch
          </h1>
          <p className="text-[var(--ink-secondary)] text-base max-w-3xl leading-relaxed">
            Available for offensive security engineering, OT/IT VAPT assessments, research collaborations, and full-time or internship roles.
          </p>
        </header>
      </Reveal>

      <Reveal delay={60}>
        <div className="clean-card rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 text-[var(--ink-secondary)]">
            <Shield className="w-4 h-4 text-[var(--accent)] shrink-0" />
            <span>Privacy notice: Mobile phone number intentionally omitted; email is monitored daily.</span>
          </div>
          <span className="text-[var(--success)] font-semibold shrink-0">Direct Email Verified</span>
        </div>
      </Reveal>

      <Reveal delay={100}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="space-y-4 lg:col-span-1">
            <div className="clean-card rounded-2xl p-5 space-y-3">
              <span className="text-xs font-semibold text-[var(--ink-muted)] block">
                Primary Email
              </span>
              <div className="text-[var(--ink)] text-sm font-semibold break-all">
                {siteConfig.email}
              </div>
              <button
                onClick={handleCopyEmail}
                className="btn-secondary w-full px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-2"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[var(--success)]" />
                    <span className="text-[var(--success)]">Copied to Clipboard</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[var(--ink-muted)]" />
                    <span>Copy Email Address</span>
                  </>
                )}
              </button>
            </div>

            <div className="clean-card rounded-2xl p-5 space-y-3">
              <span className="text-xs font-semibold text-[var(--ink-muted)] block">
                Profiles
              </span>
              <div className="space-y-2 text-xs font-semibold">
                <a
                  href={siteConfig.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-2.5 rounded-lg bg-[var(--surface-subtle)]/60 border border-[var(--border)] text-[var(--ink)] hover:border-[var(--accent)] transition-colors"
                >
                  <span>GitHub Repositories</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[var(--ink-muted)]" />
                </a>

                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-2.5 rounded-lg bg-[var(--surface-subtle)]/60 border border-[var(--border)] text-[var(--ink)] hover:border-[var(--accent)] transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[var(--ink-muted)]" />
                </a>
              </div>
            </div>

            <div className="clean-card rounded-2xl p-5 space-y-2 text-xs">
              <span className="text-xs font-semibold text-[var(--ink-muted)] block">
                Availability
              </span>
              <p className="text-[var(--ink-secondary)] leading-relaxed">
                Open to technical discussions regarding VAPT, security automation, or offensive security opportunities.
              </p>
              <div className="pt-1 font-medium text-[var(--ink)] flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[var(--success)]" />
                <span>Replies typically within 24 hours</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 clean-card rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="border-b border-[var(--border)] pb-3.5 flex items-center justify-between">
              <h2 className="text-lg font-bold text-[var(--ink)]">Send a Message</h2>
              <span className="text-xs font-medium text-[var(--ink-muted)]">Direct Email Composer</span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="honeypot"
                value={formData.honeypot}
                onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[var(--ink-secondary)] block">
                    Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full bg-[var(--bg)] border border-[var(--border)] rounded-lg px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[var(--ink-secondary)] block">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@company.com"
                    className="w-full bg-[var(--bg)] border border-[var(--border)] rounded-lg px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[var(--ink-secondary)] block">
                    Topic
                  </label>
                  <select
                    value={formData.interest}
                    onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                    className="w-full bg-[var(--bg)] border border-[var(--border)] rounded-lg px-3.5 py-2.5 text-sm text-[var(--ink)] focus:outline-none focus:border-[var(--accent)] transition-colors"
                  >
                    <option value="OT & IT VAPT Assessment">OT &amp; IT VAPT Assessment</option>
                    <option value="Offensive Security Role">Offensive Security Role</option>
                    <option value="Malware Analysis & Forensics">Malware Analysis &amp; Forensics</option>
                    <option value="WinSecure / Open-Source Tooling">WinSecure / Open-Source Tooling</option>
                    <option value="Vulnerability Disclosure / Research">Vulnerability Disclosure / Research</option>
                    <option value="General Inquiry">General Inquiry</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[var(--ink-secondary)] block">
                    Subject *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Security Engineering / VAPT Opportunity"
                    className="w-full bg-[var(--bg)] border border-[var(--border)] rounded-lg px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[var(--ink-secondary)] block">
                  Message *
                </label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Share role details, scope, or collaboration notes..."
                  className="w-full bg-[var(--bg)] border border-[var(--border)] rounded-lg p-3.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors"
                />
              </div>

              {error && (
                <div className="p-3 bg-rose-500/10 border border-rose-500/30 rounded-lg text-rose-500 text-xs font-medium">
                  {error}
                </div>
              )}

              {submitted && (
                <div className="p-3 bg-[var(--success-soft)] border border-[var(--success)]/30 rounded-lg text-[var(--success)] text-xs font-medium">
                  Email client opened. If it did not launch automatically, please email {siteConfig.email}.
                </div>
              )}

              <button
                type="submit"
                className="btn-solid px-5 py-2.5 rounded-lg text-xs font-semibold inline-flex items-center gap-2"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Compose Email</span>
              </button>
            </form>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
