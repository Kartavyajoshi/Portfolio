# Kartavya Joshi — Personal Cybersecurity & Deception Systems Portfolio

A bespoke, production-grade cybersecurity portfolio engineered with Next.js 16, TypeScript, and Tailwind CSS. Built to showcase deep offensive security capabilities, cyber deception systems, low-level OS configuration auditing, and reproducible vulnerability research.

---

## 🚀 Key Highlights & Architectural Features

- **Empirical Security Evidence**: Powered by real project repositories (`Mayastra`, `WinSecure`, `Heuresis`, `IntelCore-OSINT`, `MALWARE-ANALYZER`, `Secura-Vault`) and genuine vulnerability disclosures (`DOKPLOY-001`, `DOKPLOY-002`, `DOKPLOY-003`, `CLOUD-ACCESS-001`).
- **Research Integration**: Includes downloadable academic working paper on the **Cross-Layer Consistency Index (CLCI)** in multi-protocol deception platforms (`/assets/papers/Mayastra_Research_Paper.pdf`).
- **Real Visual Telemetry**: Integrated screenshot gallery with interactive Lightbox viewing 35+ real operational UI screenshots from Mayastra, WinSecure, Dokploy exploit proofs, and Heuresis.
- **Interactive Command Palette (`Ctrl+K` / `⌘K`)**: Instant modal search across all projects, advisories, research papers, and technical skills with keyboard shortcuts.
- **Vulnerability Advisories**: Standards-grade security writeups featuring CVSS v3.1 scoring, CWE mappings, threat models, vulnerable source code snippets, and copyable deterministic Bash/Python PoC scripts.
- **Print & ATS-Optimized Resume**: One-click printable resume (`/resume`) with dedicated CSS print styles that formats directly into an executive PDF.
- **Functional Contact Channel**: Validated interactive contact form generating prefilled encrypted email transmissions, complete with bot deterrence and PGP key fingerprinting.
- **100% Type-Safe & Pre-rendered**: Built on Next.js 16 App Router with `generateStaticParams()` across all dynamic project and advisory routes.

---

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (Turbopack, App Router)
- **Language**: TypeScript 5.9+ (Strict Mode)
- **Styling**: Tailwind CSS v4 (Custom Deep Charcoal / Emerald / Cyan Security Palette)
- **Icons**: Lucide React
- **Package Manager**: pnpm 11+
- **Font**: Geist Sans & Geist Mono

---

## 💻 Local Development & Build

### Prerequisites
- Node.js `>= 20.0.0` (Node 24 recommended)
- `pnpm` (install via `npm install -g pnpm` or `corepack enable`)

### 1. Run Development Server
```bash
pnpm install
pnpm dev
```
Navigate to `http://localhost:3000`.

### 2. Run Production Build
```bash
pnpm build
pnpm start
```
Compiles and pre-renders all 26 static pages in seconds.

---

## 📁 Content Architecture & How to Update

Content is decoupled from UI components in `src/data/`:

- **Projects**: Edit `src/data/projects.ts` to add or update systems, metrics, architecture layers, and screenshots.
- **Advisories & Writeups**: Edit `src/data/writeups.ts` to publish new vulnerability disclosures with CVSS scores, vulnerable code snippets, and reproduction PoCs.
- **Research Papers**: Edit `src/data/research.ts` to update academic publications and mathematical invariant formulations.
- **Skills Matrix**: Edit `src/data/skills.ts` to map competencies directly to projects (no fake percentage bars).
- **Security Lab**: Edit `src/data/lab.ts` to document testing sandboxes and toolchains.
- **Global Config**: Edit `src/data/siteConfig.ts` for social links, email addresses, and personal branding headlines.

---

## 🚢 Deployment

### Deploy to Vercel
1. Push this repository to GitHub:
   ```bash
   git remote add origin https://github.com/Kartavyajoshi/<repo-name>.git
   git push -u origin main
   ```
2. Import the repository into your Vercel dashboard.
3. Vercel will automatically detect Next.js and run `pnpm build`.

---

© 2026 Kartavya Joshi. Designed with mathematical precision for offensive security engineering.
