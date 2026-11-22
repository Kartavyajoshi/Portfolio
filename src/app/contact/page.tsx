"use client";

import React, { useState } from "react";
import { Mail, FolderGit2, ExternalLink, Send, Check, Copy, Terminal, Shield } from "lucide-react";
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
      setError("Error: All fields are required.");
      return;
    }

    if (!formData.email.includes("@")) {
      setError("Error: Invalid email address format.");
      return;
    }

    setError("");
    setSubmitted(true);

    const mailtoSubject = encodeURIComponent(`[SEC_INQUIRY: ${formData.interest}] ${formData.subject}`);
    const mailtoBody = encodeURIComponent(
      `SENDER: ${formData.name}\nEMAIL: ${formData.email}\nTARGET_AREA: ${formData.interest}\n\nPAYLOAD / MESSAGE:\n${formData.message}`
    );
    const mailtoUrl = `mailto:${siteConfig.primaryEmail}?subject=${mailtoSubject}&body=${mailtoBody}`;
    
    window.location.href = mailtoUrl;
  };

  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-6 py-6 sm:py-10 space-y-8 font-mono text-xs">
      {/* Header */}
      <div className="border border-neutral-800 bg-black p-4 space-y-2">
        <div className="text-neutral-500 text-[11px] flex items-center justify-between border-b border-neutral-900 pb-2">
          <span>PORT_ASSIGN: /dev/direct_comm</span>
          <span className="text-emerald-400">DISPATCH_STATUS: READY</span>
        </div>
        <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          SECURE DISPATCH & INQUIRY
        </h1>
        <p className="text-neutral-400 text-xs max-w-3xl leading-relaxed">
          Open to offensive security roles, penetration testing engagements, red team research, 
          and vulnerability coordination.
        </p>
      </div>

      {/* Privacy Notice Banner */}
      <div className="border border-neutral-800 bg-neutral-950 p-3 flex items-center justify-between text-[11px] text-neutral-400">
        <span>[OPSEC_POLICY: Mobile phone number omitted from public endpoints]</span>
        <span className="text-emerald-400 font-bold">VERIFIED_EMAIL_CHANNEL_ACTIVE</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Verified Endpoints */}
        <div className="space-y-4 lg:col-span-1">
          {/* Email Channel */}
          <div className="border border-neutral-800 bg-black p-4 space-y-3">
            <span className="text-neutral-500 text-[10px] uppercase font-bold block border-b border-neutral-900 pb-1">
              PRIMARY DIRECT INBOX
            </span>
            <div className="text-white text-xs font-bold break-all">
              {siteConfig.primaryEmail}
            </div>
            <button
              onClick={handleCopyEmail}
              className="w-full px-2.5 py-1.5 bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-neutral-200 hover:text-white transition-colors flex items-center justify-center gap-1.5 text-xs"
            >
              {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-neutral-400" />}
              <span>{copiedEmail ? "COPIED TO BUFFER" : "COPY EMAIL ADDRESS"}</span>
            </button>
          </div>

          {/* Network Profiles */}
          <div className="border border-neutral-800 bg-black p-4 space-y-3">
            <span className="text-neutral-500 text-[10px] uppercase font-bold block border-b border-neutral-900 pb-1">
              EXTERNAL PROFILES
            </span>
            <div className="space-y-2">
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-2 bg-neutral-950 border border-neutral-900 hover:border-neutral-700 text-neutral-300 hover:text-white transition-colors"
              >
                <span>GitHub (Source Repos)</span>
                <ExternalLink className="w-3 h-3 text-neutral-500" />
              </a>

              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-2 bg-neutral-950 border border-neutral-900 hover:border-neutral-700 text-neutral-300 hover:text-white transition-colors"
              >
                <span>LinkedIn (Professional)</span>
                <ExternalLink className="w-3 h-3 text-neutral-500" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Dispatch Form */}
        <div className="lg:col-span-2 border border-neutral-800 bg-black p-4 sm:p-6 space-y-4">
          <div className="border-b border-neutral-900 pb-2 text-[11px] text-neutral-500 flex items-center justify-between">
            <span className="text-white font-bold">DISPATCH FORM BUFFER</span>
            <span>TRANSMISSION: MAILTO_SEC</span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Honeypot anti-bot */}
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
              <div className="space-y-1">
                <label className="text-neutral-400 text-[11px] font-bold block">
                  SENDER_NAME *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Alex Vance"
                  className="w-full bg-neutral-950 border border-neutral-800 focus:border-emerald-500 px-3 py-2 text-white text-xs focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-neutral-400 text-[11px] font-bold block">
                  SENDER_EMAIL *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="e.g. alex@security-firm.com"
                  className="w-full bg-neutral-950 border border-neutral-800 focus:border-emerald-500 px-3 py-2 text-white text-xs focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-neutral-400 text-[11px] font-bold block">
                  AREA_OF_INTEREST
                </label>
                <select
                  value={formData.interest}
                  onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                  className="w-full bg-neutral-950 border border-neutral-800 focus:border-emerald-500 px-3 py-2 text-white text-xs focus:outline-none"
                >
                  <option value="VAPT & Penetration Testing">VAPT & Penetration Testing</option>
                  <option value="Offensive Security Engineering">Offensive Security Engineering</option>
                  <option value="Malware Analysis & Forensics">Malware Analysis & Forensics</option>
                  <option value="Windows Hardening (WinSecure)">Windows Hardening (WinSecure)</option>
                  <option value="OSINT Reconnaissance (IntelCore)">OSINT Reconnaissance (IntelCore)</option>
                  <option value="General Technical Inquiry">General Technical Inquiry</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-neutral-400 text-[11px] font-bold block">
                  SUBJECT *
                </label>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="e.g. Offensive Security Role / VAPT Discussion"
                  className="w-full bg-neutral-950 border border-neutral-800 focus:border-emerald-500 px-3 py-2 text-white text-xs focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-neutral-400 text-[11px] font-bold block">
                MESSAGE_PAYLOAD *
              </label>
              <textarea
                required
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Enter inquiry, scope details, or discussion topics..."
                className="w-full bg-neutral-950 border border-neutral-800 focus:border-emerald-500 p-3 text-white text-xs focus:outline-none"
              />
            </div>

            {error && (
              <div className="p-2.5 bg-rose-950/40 border border-rose-500/50 text-rose-400 text-xs">
                {error}
              </div>
            )}

            {submitted && (
              <div className="p-2.5 bg-emerald-950/40 border border-emerald-500/50 text-emerald-400 text-xs">
                [OK] Mail client invoked. If your mail client did not open, please send directly to {siteConfig.primaryEmail}.
              </div>
            )}

            <button
              type="submit"
              className="px-4 py-2 bg-emerald-400 hover:bg-emerald-300 text-black font-bold text-xs flex items-center gap-1.5 transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
              <span>TRANSMIT DISPATCH</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
