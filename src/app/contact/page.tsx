"use client";

import React, { useState } from "react";
import { 
  Mail, 
  FolderGit2, 
  ExternalLink, 
  Send, 
  Check, 
  Copy, 
  ShieldCheck, 
  AlertCircle
} from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    interest: "VAPT & Penetration Testing",
    subject: "",
    message: "",
    honeypot: ""
  });

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(siteConfig.primaryEmail);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.honeypot) return;

    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setError("Please fill out all required fields.");
      return;
    }

    if (!formData.email.includes("@")) {
      setError("Please provide a valid email address.");
      return;
    }

    setError("");
    setSubmitted(true);

    const mailtoSubject = encodeURIComponent(`[Inquiry - ${formData.interest}] ${formData.subject}`);
    const mailtoBody = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nArea of Interest: ${formData.interest}\n\nMessage:\n${formData.message}`
    );
    const mailtoUrl = `mailto:${siteConfig.primaryEmail}?subject=${mailtoSubject}&body=${mailtoBody}`;
    
    window.location.href = mailtoUrl;
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-12">
      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-xs font-mono text-emerald-400">
          <Mail className="w-3.5 h-3.5" />
          <span>DIRECT CONTACT CHANNEL</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-neutral-100 font-sans">
          Connect with Kartavya
        </h1>
        <p className="text-base text-neutral-300 font-sans leading-relaxed">
          Open to roles in VAPT, Offensive Security Engineering, Malware Analysis, and Threat Modeling. 
          Reach out via email or through the verified profiles below.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Verified Profiles */}
        <div className="space-y-6 lg:col-span-1">
          {/* Email Box */}
          <div className="bg-[#0b101c] border border-[#1b263b] p-5 rounded-xl space-y-3 font-mono text-xs">
            <span className="text-neutral-400 uppercase tracking-wider text-[10px] block font-semibold">
              Primary Direct Email
            </span>
            <div className="text-neutral-200 text-sm font-semibold break-all">
              {siteConfig.primaryEmail}
            </div>
            <button
              onClick={handleCopyEmail}
              className="w-full flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#111828] border border-[#202d44] hover:border-emerald-500/40 text-neutral-300 hover:text-emerald-400 transition-colors"
            >
              {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-neutral-400" />}
              <span>{copiedEmail ? "Copied to clipboard" : "Copy Email Address"}</span>
            </button>
          </div>

          {/* Social Profiles */}
          <div className="bg-[#0b101c] border border-[#1b263b] p-5 rounded-xl space-y-3 font-mono text-xs">
            <span className="text-neutral-400 uppercase tracking-wider text-[10px] block font-semibold">
              Verified Profiles
            </span>
            <div className="space-y-2">
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-2 rounded-lg bg-neutral-900/60 hover:bg-neutral-800 border border-neutral-800/80 text-neutral-300 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <FolderGit2 className="w-4 h-4 text-cyan-400" />
                  <span>GitHub @kartavyajoshi</span>
                </div>
                <ExternalLink className="w-3 h-3 text-neutral-500" />
              </a>

              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-2 rounded-lg bg-neutral-900/60 hover:bg-neutral-800 border border-neutral-800/80 text-neutral-300 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <ExternalLink className="w-4 h-4 text-emerald-400" />
                  <span>LinkedIn Profile</span>
                </div>
                <ExternalLink className="w-3 h-3 text-neutral-500" />
              </a>
            </div>
          </div>

          {/* Location & Hall of Fame Badge */}
          <div className="bg-[#0b101c] border border-[#1b263b] p-5 rounded-xl space-y-2 font-mono text-xs">
            <div className="text-neutral-400 text-[10px] uppercase font-semibold">
              Location & Honors
            </div>
            <div className="text-neutral-200">
              {siteConfig.location}
            </div>
            <div className="text-amber-400 font-semibold pt-1">
              • Odoo Security Hall of Fame
            </div>
            <div className="text-emerald-400 font-semibold">
              • ISC2 CC Certified
            </div>
            <div className="text-cyan-400 font-semibold">
              • TryHackMe: Top 1%
            </div>
          </div>
        </div>

        {/* Right Column: Direct Form */}
        <div className="lg:col-span-2 bg-[#0c111e] border border-[#1e2a40] rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-neutral-100 font-sans">
              Send a Direct Message
            </h2>
            <p className="text-xs text-neutral-400 font-sans">
              Direct communication to my verified inbox at {siteConfig.primaryEmail}.
            </p>
          </div>

          {error && (
            <div className="p-3 rounded-lg bg-red-950/60 border border-red-500/30 text-xs font-mono text-red-300 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {submitted ? (
            <div className="p-6 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-center space-y-3 font-mono text-xs">
              <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                <Check className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-neutral-100">
                Opening Your Email Client
              </h3>
              <p className="text-neutral-300 font-sans text-xs">
                Your message has been formatted. If your email application did not launch automatically, send an email directly to:
              </p>
              <div className="font-bold text-emerald-400">{siteConfig.primaryEmail}</div>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-2 text-neutral-400 hover:text-white underline text-[11px]"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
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
                  <label className="text-neutral-300 text-[11px] uppercase tracking-wider block">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Alex Smith"
                    className="w-full bg-[#080d17] border border-[#1b263b] focus:border-emerald-500/60 rounded-lg px-3.5 py-2.5 text-neutral-100 placeholder-neutral-600 focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-neutral-300 text-[11px] uppercase tracking-wider block">
                    Your Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. asmith@company.com"
                    className="w-full bg-[#080d17] border border-[#1b263b] focus:border-emerald-500/60 rounded-lg px-3.5 py-2.5 text-neutral-100 placeholder-neutral-600 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-neutral-300 text-[11px] uppercase tracking-wider block">
                    Area of Interest *
                  </label>
                  <select
                    value={formData.interest}
                    onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                    className="w-full bg-[#080d17] border border-[#1b263b] focus:border-emerald-500/60 rounded-lg px-3.5 py-2.5 text-neutral-100 focus:outline-none"
                  >
                    <option>VAPT & Penetration Testing</option>
                    <option>Threat Modeling & Industrial Security</option>
                    <option>Malware Analysis & Forensics</option>
                    <option>Security Tool Development</option>
                    <option>General Career Opportunity</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-neutral-300 text-[11px] uppercase tracking-wider block">
                    Subject Line *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="e.g. Opportunity at ABB / Security Role"
                    className="w-full bg-[#080d17] border border-[#1b263b] focus:border-emerald-500/60 rounded-lg px-3.5 py-2.5 text-neutral-100 placeholder-neutral-600 focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-neutral-300 text-[11px] uppercase tracking-wider block">
                  Message *
                </label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Detail your message, inquiry, or discussion topic..."
                  className="w-full bg-[#080d17] border border-[#1b263b] focus:border-emerald-500/60 rounded-lg px-3.5 py-2.5 text-neutral-100 placeholder-neutral-600 focus:outline-none resize-none leading-relaxed"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-lg bg-emerald-500 text-neutral-950 font-bold hover:bg-emerald-400 transition-colors flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(16,185,129,0.2)]"
              >
                <Send className="w-4 h-4" />
                <span>Send Email Transmission</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
