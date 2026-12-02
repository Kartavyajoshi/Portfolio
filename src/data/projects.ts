import { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "winsecure",
    title: "WinSecure",
    tagline: "Automated cybersecurity configuration assessment, compliance verification, and threat exposure platform for Windows.",
    generalSummary: "Scans Windows computers offline for weak security settings, dangerous defaults, and ransomware exposure, then generates safe PowerShell scripts to fix them.",
    description: "A 100% offline, read-only Windows security configuration auditing platform that evaluates 36 core OS subsystems and 62+ defensive assertions. Calculates Bayesian attack graphs, host blast radius scores, ransomware defense indices (RDI across 6 pillars), and CISA Zero Trust maturity ratings, complete with automated PowerShell hardening script generation.",
    category: "Security Engineering",
    tags: ["Windows Internals", "Security Auditing", "Zero Trust", "Bayesian Attack Graphs", "Ransomware Defense", "Python", "PowerShell"],
    featured: true,
    status: "Production",
    version: "v2.6.0 Aegis Vanguard",
    githubUrl: "https://github.com/Kartavyajoshi/WINSECURE",
    liveUrl: "https://kartavyajoshi.github.io/WINSECURE/",
    date: "2026",
    metrics: [
      { label: "Subsystems Audited", value: "36 Core Domains" },
      { label: "Defensive Assertions", value: "62+ Evaluated" },
      { label: "Offline Execution", value: "100% Air-gapped" },
      { label: "Automated Tests", value: "108 Passing" }
    ],
    problemStatement: "Windows endpoint misconfigurations—such as disabled LSA protection, exposed legacy protocols (SMBv1, LLMNR), lax PowerShell execution policies, and disabled VBS/HVCI—create lateral movement vectors. Existing tools either run destructive modifications or produce unstructured dumps without risk prioritization or safe remediation.",
    motivation: "To build a deterministic, non-destructive auditor that runs completely offline without sending telemetry to cloud vendors, produces mathematically grounded risk metrics, and generates syntax-validated PowerShell rollback and fix scripts.",
    architectureSummary: "WinSecure operates an offline collector engine that interfaces with Windows Registry hives, WMI/CIM, SecEdit security databases, and PowerShell diagnostic providers. Low-level findings feed a Multi-Attribute Risk Engine, a Bayesian Attack Graph synthesizer, and compliance baseline mappers.",
    threatModel: "Local and network-adjacent adversaries seeking credential dumping (LSASS), lateral movement via SMB/RPC, privilege escalation, or ransomware staging. WinSecure assesses the defensive barriers that stop these attack chains.",
    architectureLayers: [
      {
        name: "Telemetry & Diagnostic Collector",
        description: "Read-only collectors inspecting registry keys, LSA memory protection flags, virtualization security, and audit policies.",
        technologies: ["Python winreg", "WMI / CIM", "SecEdit APIs", "PowerShell Core"],
        keyComponents: ["Subsystem audit modules (36)", "Offline baseline fixture simulator"]
      },
      {
        name: "Risk & Correlation Engines",
        description: "Translates raw configuration states into multi-step kill chains, Bayesian attack paths, and quantified resilience scores.",
        technologies: ["Bayesian probability networks", "Graph algorithms", "Penalty deduction models"],
        keyComponents: ["Bayesian Attack Graph synthesizer", "Ransomware Defense Index (RDI)", "CISA ZTMM v2.0 Device Pillar Evaluator"]
      },
      {
        name: "Reporting & SIEM Pipeline",
        description: "Generates multi-format deliverables and streams structured NDJSON findings directly to enterprise SIEM platforms.",
        technologies: ["Jinja2 HTML templates", "SARIF format", "NDJSON"],
        keyComponents: ["Executive and Technical HTML reports", "SIEM exporters (Splunk HEC, Elastic ECS, Sentinel ASIM)", "Remediation Script Generator"]
      }
    ],
    keyFeatures: [
      "36 Subsystems & 62+ Assertions: Audits LSA RunAsPPL, Credential Guard, VBS/HVCI, CET Shadow Stacks, BitLocker, Controlled Folder Access, WDAC block rules, and SMB signing",
      "Bayesian Attack Graph Synthesis: Discovers multi-step adversary kill-chains, computes host Blast Radius (0-100), and identifies strategic choke-point mitigations",
      "Ransomware Defense Index (RDI): Evaluates survivability against extortion across 6 defense pillars including Volume Shadow Copy protection and canary tripwires",
      "CISA Zero Trust Maturity Evaluator: Scores host against the ZTMM v2.0 Device Pillar across Traditional, Initial, Advanced, and Optimal maturity stages",
      "Automated PowerShell Hardening: Emits syntax-validated PowerShell fix, rollback, and verification scripts, plus a consolidated master script",
      "Native Desktop GUI & CLI Cockpit: Interactive GUI launched with `python run.py gui`, plus a localhost REST API and webhook emitter"
    ],
    verifiedCapabilities: [
      "Verified: 108 unit and integration tests passing in automated CI suite",
      "Verified: 100% offline execution without network dependencies",
      "Verified: Full baseline mapping against CIS Windows 11 Enterprise v5.0.1, NIST SP 800-53, DISA STIG, and Microsoft Security Baselines",
      "Verified: Tested on live Windows 10, Windows 11 Enterprise, and Windows Server 2022 environments"
    ],
    securityConsiderations: [
      "Audit engine is 100% read-only; no registry keys or system settings are modified during a scan",
      "Zero telemetry callbacks to third-party endpoints, ensuring confidentiality in air-gapped networks",
      "Generated remediation scripts require explicit administrator confirmation before execution"
    ],
    testingMethodology: "Validated through 108 automated unit and integration tests, synthetic enterprise fixture simulations, and live endpoint audits on enterprise-configured Windows machines.",
    technologies: {
      core: ["Python 3.9+", "PowerShell", "Win32 APIs", "SQLite"],
      security: ["CIS Benchmarks", "NIST SP 800-53", "DISA STIG", "MITRE ATT&CK", "CISA ZTMM v2.0"],
      infrastructure: ["Windows 11 Enterprise", "Windows Server", "GitHub Actions CI", "SARIF"]
    },
    screenshots: [
      {
        url: "/assets/projects/winsecure/03_platform_landing.png",
        caption: "WinSecure — Bayesian Attack Graph & Live Telemetry",
        description: "Attack path synthesis and live 36-subsystem local collector telemetry on Windows 11 Enterprise.",
        category: "Telemetry"
      },
      {
        url: "/assets/projects/winsecure/04_modules_catalog.png",
        caption: "36 Security Domain Modules Catalog",
        description: "Catalog of audited subsystems including credential safety, virtualization security, network protocol exposures, and audit policies.",
        category: "Audit Modules"
      },
      {
        url: "/assets/projects/winsecure/05_desktop_gui_cockpit.png",
        caption: "Native Desktop GUI Cockpit",
        description: "Operational desktop application allowing security engineers to launch audits, inspect telemetry, and export reports.",
        category: "GUI"
      },
      {
        url: "/assets/projects/winsecure/01_assessment_dashboard.png",
        caption: "WinSecure Executive Assessment Dashboard",
        description: "Overall security posture score, domain breakdown, risk severity distribution, and critical misconfiguration alerts.",
        category: "Dashboard"
      },
      {
        url: "/assets/projects/winsecure/02_findings_remediation.png",
        caption: "Findings Matrix & PowerShell Remediation",
        description: "Detailed finding inspection with CIS/NIST mapping, risk rationale, and one-click copyable PowerShell remediation commands.",
        category: "Remediation"
      }
    ]
  },
  {
    slug: "heuresis",
    title: "Heuresis",
    tagline: "Open-source security assessment workbench separating vulnerability detection from evidence-backed validation.",
    generalSummary: "An authorized penetration testing and security review workbench that strictly checks engagement scope before running tools, separates raw detections from verified proof, and exports evidence-backed security reports.",
    description: "Heuresis is a modular, plugin-driven security testing harness powered by Cordis for authorized penetration testing, vulnerability assessment, secure code review, and defensive hardening. It enforces immutable scope and blocklist guards before every tool execution, isolates detection from deterministic PoC validation, and maintains complete audit logs across web consoles and headless workflows.",
    category: "Offensive Security",
    tags: ["Penetration Testing", "Security Assessment", "Scope Guard", "Validation Harness", "TypeScript", "Cordis"],
    featured: true,
    status: "Active Tool",
    version: "Web & CLI Harness",
    githubUrl: "https://github.com/Kartavyajoshi/Heuresis-AI-pentest",
    date: "2026",
    metrics: [
      { label: "Architecture", value: "Plugin-Based (Cordis)" },
      { label: "Scope Enforcement", value: "Hard Scope Guard" },
      { label: "Validation Model", value: "Detection ≠ Confirmed" },
      { label: "Export Formats", value: "PDF, DOCX, SARIF, MD" }
    ],
    problemStatement: "Automated scanners frequently mix unverified heuristic guesses with real vulnerabilities and lack hard technical controls preventing out-of-scope network traffic during engagements.",
    motivation: "To engineer a transparent, deterministic security assessment workbench where every tool call passes through an immutable scope guard, every finding tracks its validation gate state, and operators retain full step-by-step control.",
    architectureSummary: "Built on a modular Cordis plugin architecture separating the Web Command Center, scope guard enforcement layer, adaptive deterministic assessment engine, recording HTTP traffic proxy, and multi-format reporting pipeline.",
    threatModel: "Authorized web applications, APIs, source codebases, and isolated vulnerability labs where strict boundary compliance and repeatable proof-of-concept verification are mandatory.",
    architectureLayers: [
      {
        name: "Scope Guard & Audit Barrier",
        description: "Intercepts every tool call across URLs, IPv4 addresses, CIDRs, and hostnames against `.heuresis/scope.json` and `.heuresis/blocklist.json`, denying out-of-scope actions with `SCOPE_DENIED`.",
        technologies: ["TypeScript", "Policy Guards", "Audit Logging"],
        keyComponents: ["Domain/IP/CIDR scope validator", "Pre-execution blocklist", "Full decision audit trail"]
      },
      {
        name: "Deterministic Assessment & Validation Engine",
        description: "Separates raw candidate detection from deterministic verification, tracking baselines, bounded probes, hypotheses, and reproduction evidence.",
        technologies: ["Cordis Plugins", "Recording Proxy", "Baseline Differential Analysis"],
        keyComponents: ["Command cockpit", "Traffic & replay proxy", "Validation gate pipeline"]
      },
      {
        name: "Operator Console & Reporting",
        description: "Interactive web interface displaying live severity breakdowns, validation gate distributions, asset graphs, and multi-format report exports.",
        technologies: ["React", "Vite", "Tailwind CSS", "SARIF / PDF / DOCX"],
        keyComponents: ["Findings & Evidence Vault", "Exploration asset graph", "Report exporter"]
      }
    ],
    keyFeatures: [
      "Immutable Scope Guard: Enforces authorized domains, CIDRs, URLs, and blocklists before every network tool invocation",
      "Strict Detection vs. Validation Separation: Only marks findings Confirmed when independent reproduction evidence passes validation gates without contradictions",
      "Adaptive Command Cockpit: Tracks assessment phase, next planned action with rationale, hypothesis states, and real execution decision trails",
      "14 Integrated Security Surfaces: Command, Findings, Assets, Traffic, Assessments, Exploration, Labs, Benchmarks, Reports, Tools, Scope, Audit Log, Review, and Local APK/Proxy tools",
      "Multi-Format Evidence Bundles: Exports verified findings cleanly to PDF, DOCX, HTML, Markdown, JSON, and SARIF"
    ],
    verifiedCapabilities: [
      "Verified: Active security command interface with live findings analytics and validation gate charts",
      "Verified: Scope enforcement blocking unauthorized external targets before execution",
      "Verified: Deterministic loopback lab assessments verifying XSS signals, exposed `.git/HEAD` metadata, and missing security headers"
    ],
    securityConsiderations: [
      "Engineered strictly for authorized testing against owned or contracted targets with explicit scope windows",
      "Local credentials are write-only and unconfigured by default so no data is transmitted externally without explicit configuration"
    ],
    testingMethodology: "Verified against deliberately vulnerable loopback lab targets and plugin suite checks (`pnpm lint`, `pnpm test:public`, and `pnpm build`).",
    technologies: {
      core: ["TypeScript", "Node.js 24+", "React", "Cordis"],
      security: ["Scope Guards", "Evidence Validation", "Traffic Replay Proxy", "SARIF Reporting"],
      infrastructure: ["pnpm Monorepo", "Web Console", "Local Lab Environments"]
    },
    screenshots: [
      {
        url: "/assets/projects/heuresis/01_findings_analytics.png",
        caption: "Heuresis Findings & Validation Gate Distribution",
        description: "Displays active findings split by severity alongside validation gate distribution (Confirmed, Inconclusive/Unverified, False Positive).",
        category: "Findings"
      },
      {
        url: "/assets/projects/heuresis/02_assessment_command.png",
        caption: "Live Assessment Command & Decision Trail",
        description: "Shows the discovery phase, baseline establishment action rationale, target picture, and live decision trail log.",
        category: "Command"
      },
      {
        url: "/assets/projects/heuresis/03_validation_evidence.png",
        caption: "Completed Assessment & Coverage Ledger",
        description: "Presents completed bounded probe coverage, supported hypotheses, evidence artifacts, and validated findings.",
        category: "Evidence"
      }
    ]
  },
  {
    slug: "intelcore-osint",
    title: "IntelCore OSINT",
    tagline: "Professional-grade passive reconnaissance and threat intelligence automation platform.",
    generalSummary: "Collects public threat intelligence about domains, servers, and IP addresses from 11 sources like Shodan and VirusTotal without directly scanning the target.",
    description: "A professional-grade passive reconnaissance and OSINT platform. IntelCore automates intelligence gathering across 11 modules—including Shodan host intelligence, VirusTotal reputation, DNS forensics, WHOIS records, and Certificate Transparency—to generate comprehensive security risk reports without transmitting a single packet directly to target infrastructure.",
    category: "OSINT & Recon",
    tags: ["OSINT", "Passive Reconnaissance", "Threat Intelligence", "Python", "Shodan API", "DNS Forensics"],
    featured: true,
    status: "Stable Tool",
    version: "v1.2",
    githubUrl: "https://github.com/Kartavyajoshi/IntelCore-OSINT",
    date: "2025",
    metrics: [
      { label: "Intelligence Modules", value: "11 Passive Checks" },
      { label: "Target Footprint", value: "Zero Direct Packets" },
      { label: "Threat Scoring", value: "Automated Matrix" },
      { label: "Execution", value: "Asynchronous Python" }
    ],
    problemStatement: "Active scanning during preliminary reconnaissance alerts defenders, triggers intrusion defenses, and risks violating scope boundaries. Security analysts need external attack surface intelligence without touching target firewalls.",
    motivation: "To architect an asynchronous reconnaissance engine that pulls telemetry from global intelligence databases, cross-references DNS history and SSL transparency logs, and generates normalized risk assessments.",
    architectureSummary: "Modular Python platform utilizing AsyncIO to dispatch non-blocking API queries across 11 OSINT providers. Responses are parsed, normalized into a unified entity schema, and rendered in terminal tables and structured JSON.",
    threatModel: "External attack surface discovery: identifying exposed legacy services, known vulnerable service banners, DNS misconfigurations, and certificate anomalies.",
    architectureLayers: [
      {
        name: "Asynchronous Collector Layer",
        description: "Non-blocking AsyncIO clients querying Shodan, VirusTotal, Censys, CRT.sh, and WHOIS records concurrently.",
        technologies: ["Python AsyncIO", "HTTPX / Requests"],
        keyComponents: ["11 independent OSINT modules", "Rate-limit and backoff controller"]
      },
      {
        name: "Normalization & Risk Engine",
        description: "Correlates ports, DNS records, and reputation signals into a unified risk summary.",
        technologies: ["Rich CLI", "JSON / Markdown exporters"],
        keyComponents: ["Unified target schema", "Weighted exposure scorer"]
      }
    ],
    keyFeatures: [
      "11 Intelligence Modules: Shodan, VirusTotal, Censys, SecurityTrails, DNS Dumpster, WHOIS history, CRT.sh Certificate Transparency, and Reverse IP lookup",
      "Zero-Contact Architecture: 100% passive collection with zero direct probe packets",
      "Automated Risk Score: Normalizes open port risks, exposed service banners, and domain reputation into an overall risk index",
      "Multi-Format Export: Outputs clean Rich terminal matrices, JSON feeds, and Markdown risk summaries"
    ],
    verifiedCapabilities: [
      "Verified: Published and active on GitHub (Kartavyajoshi/IntelCore-OSINT)",
      "Verified: Asynchronous execution handling API rate limits and backoffs",
      "Verified: Correlates domain infrastructure across historical DNS and certificate databases"
    ],
    securityConsiderations: [
      "API credentials handled strictly via environment variables, never hardcoded or cached in output",
      "Observes provider rate limits and passive reconnaissance boundaries"
    ],
    testingMethodology: "Tested against authorized test domains, validating passive discovery accuracy against external baseline records.",
    technologies: {
      core: ["Python 3.10+", "AsyncIO", "Requests", "Rich"],
      security: ["Shodan API", "VirusTotal API", "DNS Forensics", "Certificate Transparency (CRT.sh)"],
      infrastructure: ["Linux", "Windows", "Git"]
    },
    screenshots: [
      {
        url: "/assets/projects/intelcore/03_osint_graph.png",
        caption: "IntelCore OSINT — Entity & Infrastructure Relationship Graph",
        description: "Interactive entity graph mapping target subdomains, cloud storage exposures, IP addresses, and ASN networks (example.com, 26 entities).",
        category: "Entity Graph"
      },
      {
        url: "/assets/projects/intelcore/01_osint_console.png",
        caption: "IntelCore OSINT v5.0 — Reconnaissance Audit Client",
        description: "Front-end interface overview highlighting multi-threaded passive subdomain, certificate transparency, WHOIS, and breach modules.",
        category: "Interface"
      }
    ]
  },
  {
    slug: "malwarescope",
    title: "MalwareScope / MALWARE-ANALYZER",
    tagline: "Desktop static malware analysis framework, PE inspector, and IOC extraction platform.",
    generalSummary: "Inspects suspicious files and executables safely without running them, helping analysts detect hidden payloads, extract indicators, and inspect binary structure.",
    description: "A multi-format static analysis framework and desktop tool designed for security researchers and reverse engineers. Dissects PE and ELF binaries, computes section-by-section Shannon entropy to detect packed or encrypted code, extracts IOCs, visualizes control-flow graphs, disassembles instructions, and generates threat summaries without executing untrusted files.",
    category: "Malware Analysis",
    tags: ["Malware Analysis", "Static Analysis", "PE Inspector", "Reverse Engineering", "Shannon Entropy", "YARA Heuristics", "Python"],
    featured: true,
    status: "Stable Tool",
    version: "v1.2",
    githubUrl: "https://github.com/Kartavyajoshi/MALWARE-ANALYZER",
    date: "2025 – Present",
    metrics: [
      { label: "Supported Formats", value: "PE, ELF, Office, PDF" },
      { label: "Analysis Mode", value: "100% Static (Zero Exec)" },
      { label: "Triage Engine", value: "Entropy + YARA Rules" },
      { label: "Tooling", value: "PE Explorer & Disassembler" }
    ],
    problemStatement: "Dynamic malware sandboxes can be evaded by sleep timers and VM checks. Analysts need immediate static binary inspection to identify capabilities, packing, and command-and-control indicators safely.",
    motivation: "To build a static analysis platform that runs locally on analyst workstations, inspecting PE headers, section entropy, strings, and disassembly without uploading samples to external services.",
    architectureSummary: "Parser pipeline written in Python. Analyzers inspect binary headers (DOS, PE, COFF, Optional Header), calculate Shannon entropy per section to flag UPX/Themida packing, disassemble routines with Capstone, and match custom YARA rules.",
    threatModel: "Suspicious executables, packed Trojans, ransomware staging payloads, and macro-bearing office documents.",
    keyFeatures: [
      "PE Explorer & Header Dissection: Inspects imports, exports, compiler timestamps, section characteristics, and subsystem flags",
      "Shannon Section Entropy: Section-by-section entropy calculation to pinpoint packed, obfuscated, or encrypted payloads",
      "IOC & String Extractor: Extracts IP addresses, domains, URLs, registry paths, and suspicious API call patterns",
      "Control-Flow & Disassembly: Disassembles x86/x64 instruction streams and inspects basic block control flow",
      "YARA Rule Integration: Matches sample traits against rule libraries to classify capabilities"
    ],
    verifiedCapabilities: [
      "Verified: Published and active on GitHub (Kartavyajoshi/MALWARE-ANALYZER)",
      "Verified: Accurate Shannon entropy calculation across PE/ELF sections",
      "Verified: Safe extraction of IOCs and macros without sample execution"
    ],
    securityConsiderations: [
      "File parsing logic avoids loading untrusted binaries into executable memory",
      "Analyzed files are strictly read as data bytes"
    ],
    testingMethodology: "Validated against benign test binaries, packed executables, and sample corpuses inside isolated analyst virtual machines.",
    technologies: {
      core: ["Python 3.9+", "pefile", "pyelftools", "YARA-Python", "Capstone Disassembler"],
      security: ["PE / ELF Formats", "Shannon Entropy", "IOC Extraction", "YARA Heuristics"],
      infrastructure: ["Windows", "Linux", "Git"]
    },
    screenshots: [
      {
        url: "/assets/projects/malware/overview.png",
        caption: "MalwareScope — Static Triage & Risk Score Overview",
        description: "Sample analysis for dropper.ps1 displaying risk score (81/100 CRITICAL), signal rationale, and MITRE ATT&CK technique detections (T1027, T1059).",
        category: "Triage Overview"
      },
      {
        url: "/assets/projects/malware/report.png",
        caption: "MalwareScope — Multi-Format Findings & STIX 2.1 Report",
        description: "Exportable findings summary in HTML, JSON, STIX 2.1, and CSV with indicator counts and MITRE technique mappings.",
        category: "Reporting"
      },
      {
        url: "/assets/projects/malware/batch.png",
        caption: "MalwareScope — Batch Sample Scanning Queue",
        description: "Desktop interface for triaging multiple binaries and scripts concurrently without sample execution.",
        category: "Batch Scan"
      },
      {
        url: "/assets/projects/malware/welcome.png",
        caption: "MalwareScope — Analyst Workspace Entry",
        description: "Desktop workstation start screen for opening executables, documents, or scripts into isolated static analysis.",
        category: "Workspace"
      }
    ]
  },
  {
    slug: "log-analyser",
    title: "Log Analyser",
    tagline: "System and application log triage, anomaly detection, and security pattern correlation tool.",
    generalSummary: "Automatically reads large server and login log files to highlight brute-force attempts, unusual traffic spikes, and suspicious patterns for faster incident response.",
    description: "A fast log parsing and anomaly detection engine designed for incident responders and SOC analysts. Parses diverse system and application logs, flags behavioral anomalies, correlates suspicious access patterns, and accelerates incident triage.",
    category: "Security Automation",
    tags: ["Log Triage", "Anomaly Detection", "SOC Automation", "Incident Response", "Python"],
    featured: false,
    status: "Stable Tool",
    version: "v1.0",
    githubUrl: "https://github.com/Kartavyajoshi/Log-Analyser",
    date: "2026 – Present",
    metrics: [
      { label: "Log Formats", value: "Web, Auth, Syslog" },
      { label: "Detection Engine", value: "Pattern Correlation" },
      { label: "Output", value: "Triage Alert Feed" }
    ],
    problemStatement: "During security incidents, analysts sift through gigabytes of raw logs across multiple formats. Spotting brute-force bursts, scanner probes, or unauthorized logins manually takes critical response time.",
    motivation: "To build an automated log triage tool that ingests disparate log streams, extracts IP and user artifacts, and surfaces high-signal anomalies.",
    architectureSummary: "Streaming Python parser that normalizes timestamps and identity fields across log sources and applies statistical frequency thresholds and heuristic rules to surface attack timelines.",
    threatModel: "Credential brute-force, automated web enumeration, and anomalous authentication activity.",
    keyFeatures: [
      "Multi-Format Parsing: Supports Apache/Nginx access logs, Linux auth.log, Windows Event logs, and syslog",
      "Anomaly Detection: Flags abnormal request frequencies, HTTP error bursts, and off-hours login spikes",
      "Threat Correlation: Groups related events by IP and user identity to build clear timelines",
      "Rapid Triage Summary: Emits prioritized summaries with actionable IP and user-agent indicators"
    ],
    verifiedCapabilities: [
      "Verified: Published and active on GitHub (Kartavyajoshi/Log-Analyser)",
      "Verified: Real-time parsing of server access and authentication logs",
      "Verified: Heuristic detection of brute-force and web scanner signatures"
    ],
    securityConsiderations: [
      "Processes all logs locally without transmitting internal IPs or usernames to external endpoints"
    ],
    testingMethodology: "Tested against access and authentication logs containing SSH brute-force and web enumeration traffic.",
    technologies: {
      core: ["Python 3.10+", "Regex", "Statistical Analysis"],
      security: ["Log Forensics", "SIEM Event Parsing", "Anomaly Correlation"],
      infrastructure: ["Linux", "Windows"]
    },
    screenshots: [
      {
        url: "/assets/projects/log-analyser/report-charts-dark.png",
        caption: "Log Analyser — Activity Charts & Anomaly Distribution",
        description: "Web server access log analysis showing 100% parser coverage, alert severity mix, HTTP response breakdown, and log source metrics.",
        category: "Analytics"
      },
      {
        url: "/assets/projects/log-analyser/report-findings.png",
        caption: "Log Analyser — Prioritized Threat Findings & Alerts",
        description: "Correlated rule matches highlighting probe activity, anomalous patterns, and source IP indicators.",
        category: "Findings"
      },
      {
        url: "/assets/projects/log-analyser/report-forensics.png",
        caption: "Log Analyser — Forensics & Network Indicator Breakdown",
        description: "Detailed network entity extraction across IPs, user agents, and authentication timelines.",
        category: "Forensics"
      },
      {
        url: "/assets/projects/log-analyser/report-overview.png",
        caption: "Log Analyser — Executive Triage Overview",
        description: "Plain-language diagnostic breakdown of scanned time window, HTTP errors, and concentrated threat sources.",
        category: "Overview"
      },
      {
        url: "/assets/projects/log-analyser/workspace-home.png",
        caption: "Log Analyser — Workspace Home",
        description: "Main ingestion and analysis launch console supporting web, authentication, and system log formats.",
        category: "Workspace"
      }
    ]
  },
  {
    slug: "secura-vault",
    title: "Secura-Vault",
    tagline: "Hardware-bound, zero-knowledge offline password and digital asset vault built in Rust.",
    generalSummary: "An offline password vault in Rust that locks encrypted secrets to your specific computer's hardware identity and prevents screen capture leaks.",
    description: "SecuraVault 2.0 (Fortress Edition) is a zero-knowledge, 100% offline password and digital asset vault engineered in memory-safe Rust. Uses Argon2id key derivation, AES-256-GCM authenticated encryption, hardware Machine GUID salting, Windows Display Affinity (`WDA_EXCLUDEFROMCAPTURE`) against screen capture, and anti-forensic RAM scrubbing.",
    category: "Cryptography",
    tags: ["Applied Cryptography", "Rust", "Anti-Forensics", "Argon2id", "AES-256-GCM", "Hardware-Bound Security"],
    featured: false,
    status: "Stable Tool",
    version: "v2.0 Fortress (Rust)",
    githubUrl: "https://github.com/Kartavyajoshi/Secura-Vault",
    date: "2025 – 2026",
    metrics: [
      { label: "Encryption", value: "AES-256-GCM" },
      { label: "KDF", value: "Argon2id Memory-Hard" },
      { label: "Runtime Footprint", value: "~15 MB RAM (<100ms)" },
      { label: "Hardware Binding", value: "Machine GUID Entropy" }
    ],
    problemStatement: "Standard cloud password managers expose centralized vaults, while naive local vaults can be copied to another machine for GPU brute-forcing or leaked from RAM and screen scrapers.",
    motivation: "To engineer a memory-safe Rust vault physically bound to local hardware identifiers, protected against screen recording (`WDA_EXCLUDEFROMCAPTURE`), and wiping plaintext buffers from memory after access.",
    architectureSummary: "Combines master passphrase with local motherboard Machine GUID salt via Argon2id (`t=4, m=64MB, p=4`) to derive a 256-bit key encrypting credentials with AES-256-GCM and HMAC-SHA256 verification inside ~15 MB Rust runtime.",
    threatModel: "Device theft, unauthorized vault file copying, screen-capture spyware, and offline brute-force cracking.",
    keyFeatures: [
      "Memory-Safe Rust Core: Sub-100ms cold startup in a ~15 MB runtime footprint",
      "Hardware-Bound Key Derivation: Combines Argon2id KDF with Machine GUID hardware salt so stolen vault files fail to decrypt elsewhere",
      "AES-256-GCM Authenticated Encryption: 96-bit nonces and 128-bit authentication tags preventing tampering",
      "Anti-Screenshot & Memory Scrubbing: Uses Windows Display Affinity (`WDA_EXCLUDEFROMCAPTURE`) and zeroes mutable RAM key buffers after use",
      "Live Per-Asset TOTP & Security Audit: Built-in 2FA authenticator and scanner for weak, reused, or stale secrets"
    ],
    verifiedCapabilities: [
      "Verified: Published and active on GitHub (Kartavyajoshi/Secura-Vault)",
      "Verified: Hardware-bound decryption preventing unauthorized cross-machine vault access",
      "Verified: Built-in TOTP generator and NIST 800-88 style emergency shredder"
    ],
    securityConsiderations: [
      "100% offline local operation with zero outbound sockets or cloud sync",
      "Zeroes plaintext credential variables in memory immediately after exit"
    ],
    testingMethodology: "Verified authenticated ciphertext integrity and hardware-mismatch key rejection across Windows environments.",
    technologies: {
      core: ["Rust 2021", "Python", "Tauri / Web UI"],
      security: ["AES-256-GCM", "Argon2id", "Hardware GUID Entropy", "WDA_EXCLUDEFROMCAPTURE"],
      infrastructure: ["Windows", "Cross-Platform Desktop"]
    },
    screenshots: [
      {
        url: "/assets/projects/secura/01_vault_login.png",
        caption: "SecuraVault 2.0 — Hardware-Locked Rust Vault Unlock UI",
        description: "Master password unlock interface enforcing local Hardware Guard and Argon2id key derivation before decrypting secrets.",
        category: "Vault UI"
      },
      {
        url: "/assets/projects/secura/02_vault_portal.png",
        caption: "SecuraVault 2.0 — Portal & Live TOTP Security Sandbox",
        description: "Overview portal showcasing Rust core architecture, live RFC 6238 TOTP generator, and theme controls.",
        category: "Portal"
      }
    ]
  }
];
