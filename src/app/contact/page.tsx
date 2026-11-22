"use client";

import React, { useState } from "react";
import { Mail, FolderGit2, ExternalLink, Send, Check, Copy, Radio, Shield, CheckCircle2 } from "lucide-react";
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
    navigator.clipboard.writeText(siteConfig.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.honeypot) return;

    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setError("Please fill out all required fields before transmission.");
      return;
    }

    if (!formData.email.includes("@")) {
      setError("Invalid email format detected.");
      return;
    }

    setError("");
    setSubmitted(true);

    const mailtoSubject = encodeURIComponent(`[INQUIRY: ${formData.interest}] ${formData.subject}`);
    const mailtoBody = encodeURIComponent(
      `TRANSMISSION SENDER: ${formData.name}\nREPLY-TO: ${formData.email}\nTARGET DOMAIN: ${formData.interest}\n\nPAYLOAD:\n${formData.message}`
    );
    const mailtoUrl = `mailto:${siteConfig.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
    
    window.location.href = mailtoUrl;
  };

  return (
    <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 py-10 md:py-16 space-y-10">
      
      {/* ── 1. HEADER ── */}
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs font-mono text-purple-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400 twinkle"></span>
          <span>COMMUNICATIONS ARRAY // DIRECT TRANSMISSION</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-sans">
          Deep Space Comms Channel
        </h1>
        <p className="text-slate-300 text-base max-w-3xl leading-relaxed">
          Open communication channels for offensive security opportunities, industrial VAPT, threat modeling, security tool collaborations, and vulnerability disclosures.
        </p>
      </div>

      {/* ── 2. OPSEC SECURITY BANNER ── */}
      <div className="viewport rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-mono border-purple-500/20 bg-purple-950/20">
        <div className="flex items-center gap-2 text-purple-300">
          <Shield className="w-4 h-4 text-purple-400 shrink-0" />
          <span>OPSEC PROTOCOL: Mobile phone number omitted from public endpoints to prevent reconnaissance.</span>
        </div>
        <span className="text-cyan-300 font-semibold shrink-0 flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          VERIFIED EMAIL CHANNEL ONLINE
        </span>
      </div>

      {/* ── 3. TRANSMISSION ARRAY GRID ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Endpoints & Relays */}
        <div className="space-y-4 lg:col-span-1">
          {/* Direct Email Transceiver */}
          <div className="viewport hud-corners rounded-2xl p-5 space-y-3">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">
              Primary Direct Frequency
            </span>
            <div className="text-white text-sm font-bold font-mono break-all">
              {siteConfig.email}
            </div>
            <button
              onClick={handleCopyEmail}
              className="btn-glass w-full px-3 py-2 rounded-xl text-xs font-mono flex items-center justify-center gap-2"
            >
              {copiedEmail ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Copied to Clipboard</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-purple-400" />
                  <span>Copy Address</span>
                </>
              )}
            </button>
          </div>

          {/* External Relays */}
          <div className="viewport rounded-2xl p-5 space-y-3">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">
              External Orbital Relays
            </span>
            <div className="space-y-2 text-xs font-mono">
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-purple-400/30 text-slate-300 hover:text-white transition-all"
              >
                <div className="flex items-center gap-2">
                  <FolderGit2 className="w-3.5 h-3.5 text-purple-400" />
                  <span>GitHub Repositories</span>
                </div>
                <ExternalLink className="w-3 h-3 text-slate-500" />
              </a>

              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-purple-400/30 text-slate-300 hover:text-white transition-all"
              >
                <div className="flex items-center gap-2">
                  <Radio className="w-3.5 h-3.5 text-cyan-400" />
                  <span>LinkedIn Network</span>
                </div>
                <ExternalLink className="w-3 h-3 text-slate-500" />
              </a>
            </div>
          </div>

          {/* Station Status Card */}
          <div className="viewport rounded-2xl p-5 space-y-2 text-xs">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">
              Station Readiness
            </span>
            <p className="text-slate-300 leading-relaxed">
              Actively monitoring inbound transmissions for offensive security roles, Red Team research, and tool engineering discussions.
            </p>
            <div className="pt-2 text-[11px] font-mono text-purple-300 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Standard Response: Within 24 Hours</span>
            </div>
          </div>
        </div>

        {/* Right Column: Transmission Console */}
        <div className="lg:col-span-2 viewport hud-corners rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="scanner-line"></div>
          <div className="border-b border-purple-500/15 pb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold text-white font-sans">Transmission Console</h2>
            <span className="text-[10px] font-mono text-purple-400">ENCRYPTION: STANDARD TLS</span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Honeypot */}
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
                <label className="text-xs font-mono text-slate-400 block">
                  Sender Identity *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Alex Vance"
                  className="w-full bg-white/5 border border-purple-500/20 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-purple-400 transition-colors font-sans"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono text-slate-400 block">
                  Sender Frequency (Email) *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="e.g. alex@security-firm.com"
                  className="w-full bg-white/5 border border-purple-500/20 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-purple-400 transition-colors font-sans"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-mono text-slate-400 block">
                  Domain of Interest
                </label>
                <select
                  value={formData.interest}
                  onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                  className="w-full bg-[#0a0520] border border-purple-500/20 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-purple-400 transition-colors font-sans"
                >
                  <option value="VAPT & Penetration Testing">VAPT & Penetration Testing</option>
                  <option value="Offensive Security Engineering">Offensive Security Engineering</option>
                  <option value="Malware Analysis & Forensics">Malware Analysis & Forensics</option>
                  <option value="Windows Hardening (WinSecure)">Windows Hardening (WinSecure)</option>
                  <option value="OSINT Reconnaissance (IntelCore)">OSINT Reconnaissance (IntelCore)</option>
                  <option value="General Technical Inquiry">General Technical Inquiry</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono text-slate-400 block">
                  Transmission Subject *
                </label>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="e.g. Offensive Security Role / VAPT Discussion"
                  className="w-full bg-white/5 border border-purple-500/20 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-purple-400 transition-colors font-sans"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-slate-400 block">
                Message Payload *
              </label>
              <textarea
                required
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Compose your transmission, scope details, or collaboration proposal..."
                className="w-full bg-white/5 border border-purple-500/20 rounded-xl p-4 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-purple-400 transition-colors font-sans"
              />
            </div>

            {error && (
              <div className="p-3 bg-rose-950/40 border border-rose-500/40 rounded-xl text-rose-300 text-xs font-mono">
                {error}
              </div>
            )}

            {submitted && (
              <div className="p-3 bg-emerald-950/40 border border-emerald-500/40 rounded-xl text-emerald-300 text-xs font-mono">
                [TRANSMISSION INITIATED] Your default mail client has been invoked. If it did not open automatically, please send directly to {siteConfig.email}.
              </div>
            )}

            <button
              type="submit"
              className="btn-glow px-6 py-3 rounded-xl text-xs font-mono font-medium flex items-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>Transmit Message</span>
            </button>
          </form>
        </div>

      </div>

    </div>
  );
}
