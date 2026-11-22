import React from "react";
import Link from "next/link";
import { 
  Terminal, 
  ShieldCheck, 
  User, 
  ArrowRight, 
  FileText, 
  FolderGit2, 
  Mail, 
  ExternalLink, 
  Briefcase,
  Award,
  GraduationCap
} from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-12">
      {/* Header */}
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-xs font-mono text-emerald-400">
          <User className="w-3.5 h-3.5" />
          <span>CYBERSECURITY PROFILE</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-neutral-100 font-sans">
          About Kartavya Joshi
        </h1>
        <p className="text-base sm:text-lg text-emerald-400 font-mono font-semibold">
          {siteConfig.role}
        </p>
        <p className="text-xs font-mono text-neutral-400">
          {siteConfig.location} • <span className="text-cyan-400">TryHackMe: Top 1%</span>
        </p>
      </div>

      {/* Main Narrative */}
      <div className="space-y-6 text-sm sm:text-base text-neutral-300 font-sans leading-relaxed border-t border-[#1c273c] pt-8">
        <p>
          I am an M.Tech Cyber Security student at the <strong>National Forensic Sciences University (NFSU)</strong> in Gandhinagar, 
          currently working as a <strong>Cybersecurity Intern at ABB</strong> focusing on vulnerability assessment, penetration testing (VAPT), 
          and threat modeling on enterprise and industrial environments.
        </p>

        <p>
          My technical philosophy centers on building custom security tooling from scratch. Rather than relying solely on automated scanners, 
          I engineer my own exploitation frameworks (<Link href="/projects/agneyastra" className="text-emerald-400 underline underline-offset-4">Agneyastra</Link>), 
          malware static analysis platforms (<Link href="/projects/malwarescope" className="text-emerald-400 underline underline-offset-4">MalwareScope</Link>), 
          Windows security configuration auditors (<Link href="/projects/winsecure" className="text-emerald-400 underline underline-offset-4">WinSecure</Link>), 
          and passive OSINT platforms (<Link href="/projects/intelcore-osint" className="text-emerald-400 underline underline-offset-4">IntelCore</Link>).
        </p>

        <p>
          I am acknowledged in the official <strong>Odoo Security Hall of Fame</strong> for responsibly reporting vulnerabilities, 
          hold the <strong>ISC2 Certified in Cybersecurity (CC)</strong> and <strong>Google Cybersecurity Professional Certificate</strong>, 
          and co-authored research on cyber-physical forensics accepted at <strong>IEEE DRAS 2026</strong>.
        </p>
      </div>

      {/* Quick Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
        <div className="bg-[#0b101c] p-4 rounded-xl border border-[#1b263b] space-y-2">
          <div className="flex items-center gap-2 text-cyan-400 font-bold">
            <Briefcase className="w-4 h-4" />
            <span>Current Role</span>
          </div>
          <p className="text-neutral-300 font-sans text-xs">
            Cybersecurity Intern at ABB, running VAPT and threat modeling on industrial and enterprise systems.
          </p>
        </div>

        <div className="bg-[#0b101c] p-4 rounded-xl border border-[#1b263b] space-y-2">
          <div className="flex items-center gap-2 text-emerald-400 font-bold">
            <GraduationCap className="w-4 h-4" />
            <span>Academic Track</span>
          </div>
          <p className="text-neutral-300 font-sans text-xs">
            M.Tech in Cyber Security at NFSU (8.95 CPI); B.E. in Computer Science & Engineering (9.60 CGPA).
          </p>
        </div>

        <div className="bg-[#0b101c] p-4 rounded-xl border border-[#1b263b] space-y-2">
          <div className="flex items-center gap-2 text-amber-400 font-bold">
            <Award className="w-4 h-4" />
            <span>Honors</span>
          </div>
          <p className="text-neutral-300 font-sans text-xs">
            Odoo Security Hall of Fame, IEEE DRAS 2026 research paper, and TryHackMe Top 1% ranking.
          </p>
        </div>
      </div>

      {/* Core Engineering Tenets */}
      <div className="space-y-4">
        <h2 className="font-mono text-xs uppercase tracking-wider text-neutral-400 font-semibold">
          Engineering Approach & Testing Philosophy
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {siteConfig.corePrinciples.map((p, idx) => (
            <div key={p.title} className="bg-[#090d16] border border-[#182337] p-5 rounded-xl space-y-2">
              <div className="font-mono text-xs text-emerald-400 font-semibold">
                0{idx + 1}. {p.title}
              </div>
              <p className="text-xs text-neutral-400 font-sans leading-relaxed">
                {p.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Connect Box */}
      <div className="bg-gradient-to-b from-[#0e1526] to-[#090e1a] border border-[#233552] rounded-xl p-8 space-y-4">
        <h2 className="text-xl font-bold text-neutral-100 font-sans">
          Opportunities & Roles
        </h2>
        <p className="text-sm text-neutral-300 font-sans leading-relaxed">
          Open to roles in <strong>Red Teaming, Offensive Security Engineering, Vulnerability Assessment (VAPT), and Security Analysis</strong>.
        </p>

        <div className="pt-2 flex flex-wrap items-center gap-3 font-mono text-xs">
          <a
            href={`mailto:${siteConfig.primaryEmail}`}
            className="px-5 py-2.5 rounded-lg bg-emerald-500 text-neutral-950 font-bold hover:bg-emerald-400 transition-colors flex items-center gap-2"
          >
            <Mail className="w-4 h-4" />
            <span>Email Kartavya</span>
          </a>

          <Link
            href="/resume"
            className="px-4 py-2.5 rounded-lg bg-[#121a2c] border border-[#233552] hover:border-neutral-600 text-neutral-300 transition-colors flex items-center gap-2"
          >
            <FileText className="w-4 h-4 text-neutral-400" />
            <span>Inspect Resume</span>
          </Link>

          <a
            href={siteConfig.github}
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2.5 rounded-lg bg-[#121a2c] border border-[#233552] hover:border-cyan-500/50 text-neutral-300 hover:text-cyan-400 transition-colors flex items-center gap-2"
          >
            <FolderGit2 className="w-4 h-4 text-cyan-400" />
            <span>GitHub Profile</span>
            <ExternalLink className="w-3 h-3 text-neutral-500" />
          </a>
        </div>
      </div>
    </div>
  );
}
