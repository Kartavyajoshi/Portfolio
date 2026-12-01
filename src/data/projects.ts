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
    problemStatement: "Windows endpoint misconfigurations—such as disabled LSA protection, exposed legacy protocols (SMBv1, LLMNR), lax PowerShell execution policies, and disabled VBS/HVCI—create catastrophic lateral movement vectors. Existing tools either run destructive modifications or produce unstructured dumps without Bayesian risk prioritization or actionable remediation.",
    motivation: "To build a deterministic, non-destructive auditor that runs completely offline without sending telemetry to cloud vendors, produces mathematically grounded risk metrics, and generates syntax-validated PowerShell rollback/fix scripts.",
    architectureSummary: "WinSecure operates an offline collector engine that interfaces with Windows Registry hives, WMI/CIM, SecEdit security databases, and PowerShell diagnostic providers. Low-level findings feed a Multi-Attribute Risk Engine, a Bayesian Attack Graph synthesizer, and compliance baseline mappers.",
    threatModel: "Local and network-adjacent adversaries seeking credential dumping (Mimikatz/LSASS), lateral movement via SMB/RPC, privilege escalation, or ransomware staging. WinSecure assesses the defensive barriers that stop these attack chains.",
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
      "Zero telemetry callbacks to third-party endpoints, ensuring complete confidentiality in classified or air-gapped networks",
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
      },
      {
        url: "/assets/projects/winsecure/05_desktop_gui_cockpit.png",
        caption: "Native Desktop GUI Cockpit",
        description: "Operational desktop application allowing security engineers to launch audits, inspect telemetry, and export reports.",
        category: "GUI"
      },
      {
        url: "/assets/projects/winsecure/04_modules_catalog.png",
        caption: "36 Security Domain Modules Catalog",
        description: "Catalog of audited subsystems including credential safety, virtualization security, network protocol exposures, and audit policies.",
        category: "Audit Modules"
      },
      {
        url: "/assets/projects/winsecure/03_platform_landing.png",
        caption: "Documentation & Threat Matrix Portal",
        description: "Public documentation portal and interactive threat matrix hosted on GitHub Pages.",
        category: "Documentation"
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
    problemStatement: "Active scanning during preliminary reconnaissance alerts blue teams, triggers defensive countermeasures, and can violate scope boundaries. Security analysts require deep attack surface intelligence without touching target firewalls.",
    motivation: "To architect an asynchronous reconnaissance engine that pulls telemetry from global intelligence databases, cross-references DNS history and SSL transparency logs, and generates normalized risk assessments.",
    architectureSummary: "Modular Python platform utilizing AsyncIO to dispatch non-blocking API queries across 11 OSINT providers. Responses are parsed, normalized into a unified entity schema, and rendered in terminal tables and structured JSON.",
    threatModel: "Adversary external reconnaissance: identifying vulnerable legacy services, unpatched exposed CVEs, DNS misconfigurations, and certificate anomalies.",
    keyFeatures: [
      "11 Intelligence Modules: Shodan, VirusTotal, Censys, SecurityTrails, DNS Dumpster, WHOIS history, CRT.sh Certificate Transparency, and Reverse IP lookup",
      "Zero-Contact Architecture: 100% passive collection ensuring complete operator invisibility",
      "Automated Risk Score: Normalizes open port risks, exposed service banners, and domain reputation into an overall risk index",
      "Multi-Format Export: Outputs clean Rich terminal matrices, JSON feeds, and Markdown risk summaries"
    ],
    verifiedCapabilities: [
      "Verified: Published and active on GitHub (Kartavyajoshi/IntelCore-OSINT)",
      "Verified: Fully asynchronous execution handling API rate limits and backoffs",
      "Verified: Correlates domain infrastructure across historical DNS and certificate databases"
    ],
    securityConsiderations: [
      "API credentials handled strictly via environment variables, never hardcoded or cached in output",
      "Strictly observes provider rate limits and ethical passive reconnaissance boundaries"
    ],
    testingMethodology: "Tested against test domains and authorized scopes, validating passive discovery accuracy against active scanner baselines.",
    technologies: {
      core: ["Python 3.10+", "AsyncIO", "Requests", "Rich"],
      security: ["Shodan API", "VirusTotal API", "DNS Forensics", "Certificate Transparency (CRT.sh)"],
      infrastructure: ["Linux", "Windows", "Git"]
    },
    screenshots: []
  },
  {
    slug: "agneyastra",
    title: "Agneyastra",
    tagline: "Cross-platform post-exploitation and offensive security automation framework.",
    generalSummary: "Automates ethical penetration testing steps—such as privilege escalation checks and persistence verification—across Linux, Windows, and Android test environments.",
    description: "Built an end-to-end framework automating post-exploitation mechanics across Linux, Windows, and Android. Tested end-to-end against Metasploitable2 and Android 7, featuring modular components for privilege escalation, persistence, lateral movement, credential harvesting, and anti-forensic safeguards.",
    category: "Offensive Security",
    tags: ["Exploitation Framework", "Post-Exploitation", "Privilege Escalation", "Anti-Forensics", "Python", "Bash"],
    featured: true,
    status: "Active Tool",
    version: "v1.0",
    githubUrl: "https://github.com/Kartavyajoshi",
    isPrivateRepo: true,
    date: "2025 – Present",
    metrics: [
      { label: "Target Platforms", value: "Linux, Windows, Android" },
      { label: "Validation Labs", value: "Metasploitable2 & Android 7" },
      { label: "Post-Exploitation", value: "Modular Architecture" },
      { label: "Evasion", value: "Anti-Forensic Cleaning" }
    ],
    problemStatement: "Red team operators and penetration testers often face fragmented post-exploitation tooling requiring manual execution of enumeration, privilege escalation, and log cleanup, increasing operational friction and detection risk.",
    motivation: "To build a cohesive, cross-platform framework that automates payload delivery, execution, and modular post-exploitation workflows across diverse operating systems in authorized lab environments.",
    architectureSummary: "Engineered in Python and Bash with a modular payload and listener architecture. Payloads execute staged or stageless enumeration, harvest credentials, establish persistence through registry or systemd hooks, and execute automated artifact sanitization upon completion.",
    threatModel: "Enterprise network lateral movement: transitioning from initial unprivileged foothold to local administrator or root, extracting session credentials, and evading standard endpoint detection.",
    keyFeatures: [
      "Cross-Platform Automation: Supports automated exploitation and session management across Linux, Windows, and Android",
      "Privilege Escalation Modules: Automated enumeration of SUID binaries, unquoted service paths, misconfigured sudoers, and kernel vulnerabilities",
      "Credential Harvesting: Dumps stored browser passwords, session tokens, and cached credentials in target memory",
      "Anti-Forensic Cleaning: In-memory execution capabilities, log wiping scripts, and automated artifact cleanup to leave no traces on disk",
      "Persistence Mechanisms: Scheduled task creation, registry run-keys, and systemd service installation"
    ],
    verifiedCapabilities: [
      "Verified: Tested end-to-end (payload delivery and execution) against Metasploitable2 and Android 7",
      "Verified: Modular post-exploitation features executing privilege escalation and credential harvesting",
      "Verified: Automated anti-forensic cleanup routines removing temporary files and logs"
    ],
    securityConsiderations: [
      "Built exclusively for authorized penetration testing engagements and controlled research environments",
      "Failsafe mechanisms built into scripts to prevent execution on out-of-scope production hosts"
    ],
    testingMethodology: "Extensively verified in isolated hypervisor labs against intentionally vulnerable targets including Metasploitable2 and Android emulators.",
    technologies: {
      core: ["Python", "Bash", "PowerShell", "Linux Internals"],
      security: ["Privilege Escalation", "Credential Harvesting", "Persistence", "Anti-Forensics"],
      infrastructure: ["VirtualBox", "VMware", "Android SDK / ADB"]
    },
    screenshots: []
  },
  {
    slug: "malwarescope",
    title: "MalwareScope / MALWARE-ANALYZER",
    tagline: "Desktop static malware analysis framework, PE inspector, and IOC extraction platform.",
    generalSummary: "Inspects suspicious files and executables safely without running them, helping analysts detect hidden payloads, extract indicators, and inspect binary structure.",
    description: "A comprehensive multi-format static analysis framework and desktop tool designed for security researchers and reverse engineers. Dissects PE and ELF binaries, computes section-by-section Shannon entropy to detect packed or encrypted code, extracts IOCs, visualizes control-flow graphs, disassembles instructions, and generates threat summaries without executing untrusted files.",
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
    problemStatement: "Dynamic malware sandboxing can be circumvented by evasion techniques such as sleep delays, sandbox detection, and environmental checks. Analysts require immediate, safe static disassembly to identify capabilities, packing algorithms, and command-and-control indicators.",
    motivation: "To build a robust static analysis platform that runs on analyst workstations, providing deep inspection into PE headers, section entropy, string decoding, and disassembly without needing cloud upload.",
    architectureSummary: "Parser pipeline written in Python. Analyzers parse binary headers (DOS, PE, COFF, Optional Header, Data Directories), calculate Shannon entropy per section to detect UPX/Themida packing, disassemble binary routines, and match against custom YARA heuristic rules.",
    threatModel: "Malicious executables, packed Trojans, ransomware staging payloads, and weaponized documents containing obfuscated macros.",
    keyFeatures: [
      "PE Explorer & Header Dissection: Inspects imports, exports, compiler timestamps, section characteristics, and subsystem flags",
      "Shannon Section Entropy: Section-by-section entropy calculation to pinpoint packed, obfuscated, or encrypted payloads",
      "IOC & String Extractor: Extracts IP addresses, domains, URLs, registry paths, and suspicious API call patterns",
      "Control-Flow & Disassembly: Disassembles x86/x64 instruction streams and renders basic block control flow graphs",
      "YARA Rule Integration: Matches sample features against rule libraries to classify malware families and capabilities"
    ],
    verifiedCapabilities: [
      "Verified: Published and active on GitHub (Kartavyajoshi/MALWARE-ANALYZER)",
      "Verified: Accurate Shannon entropy calculation matching industry standard reverse engineering suites",
      "Verified: Safe extraction of IOCs and VBA macros from weaponized office documents"
    ],
    securityConsiderations: [
      "File parsing logic is hardened to prevent buffer overflow attacks from malformed binary headers",
      "Analyzed files are never invoked, loaded into execution memory, or executed"
    ],
    testingMethodology: "Validated against benign test binaries, packed executables, and historical malware sample corpuses in disconnected analyst virtual machines.",
    technologies: {
      core: ["Python 3.9+", "pefile", "pyelftools", "YARA-Python", "Capstone Disassembler"],
      security: ["PE / ELF Formats", "Shannon Entropy", "IOC Extraction", "YARA Heuristics"],
      infrastructure: ["Windows", "Linux", "Git"]
    },
    screenshots: []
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
    problemStatement: "During security incidents, analysts are inundated with gigabytes of raw logs across multiple formats. Identifying bruteforce attacks, unauthorized privilege use, or web scan probes requires hours of manual regex searching.",
    motivation: "To write an automated log triage tool that ingests disparate log streams, extracts key security artifacts (IPs, user agents, failure frequencies), and surfaces high-confidence anomalies.",
    architectureSummary: "Streaming log parser in Python that chunks incoming log files, normalizes timestamp and identity fields into standard events, and applies statistical frequency analysis and heuristic rules to identify attack activity.",
    threatModel: "Credential bruteforce, web application enumeration, lateral movement authentication anomalies, and privilege escalation attempts.",
    keyFeatures: [
      "Multi-Format Parsing: Supports Apache/Nginx access logs, Linux auth.log, Windows Security Event logs, and syslog",
      "Anomaly Detection: Identifies abnormal connection frequencies, unusual HTTP status spikes, and after-hours login attempts",
      "Threat Correlation: Clusters related events by IP and user identity to reconstruct attacker timeline",
      "Rapid Triage Summary: Emits prioritized incident summaries with actionable forensic IOCs"
    ],
    verifiedCapabilities: [
      "Verified: Published and active on GitHub (Kartavyajoshi/Log-Analyser)",
      "Verified: Real-time parsing of high-volume server access and authentication logs",
      "Verified: Heuristic detection of bruteforce and automated web vulnerability scanner signatures"
    ],
    securityConsiderations: [
      "Processes logs locally without sending sensitive internal IPs or usernames to external cloud services"
    ],
    testingMethodology: "Benchmarked against real and synthetic attack logs containing hydra SSH bruteforce, nikto scans, and credential stuffing activity.",
    technologies: {
      core: ["Python 3.10+", "Regex", "Statistical Analysis"],
      security: ["Log Forensics", "SIEM Event Parsing", "Anomaly Correlation"],
      infrastructure: ["Linux", "Windows"]
    },
    screenshots: []
  },
  {
    slug: "secura-vault",
    title: "Secura-Vault",
    tagline: "Hardware-bound, anti-forensic password manager engineered for high-security environments.",
    generalSummary: "An offline password vault that ties encrypted secrets to the specific computer's hardware identity so copied vault files cannot be unlocked on another machine.",
    description: "An industrial-grade password management application engineered for high-security environments. Implements advanced anti-forensic protocols, machine GUID hardware binding, Argon2id key derivation, and AES-256-GCM authenticated encryption to guarantee zero-knowledge local secret storage.",
    category: "Cryptography",
    tags: ["Applied Cryptography", "Anti-Forensics", "Argon2id", "AES-256-GCM", "Hardware-Bound Security", "Python"],
    featured: false,
    status: "Stable Tool",
    version: "v1.1",
    githubUrl: "https://github.com/Kartavyajoshi/Secura-Vault",
    date: "2025",
    metrics: [
      { label: "Encryption", value: "AES-256-GCM" },
      { label: "KDF", value: "Argon2id Memory-Hard" },
      { label: "Hardware Binding", value: "Machine GUID Entropy" },
      { label: "Storage Model", value: "Zero-Knowledge Local" }
    ],
    problemStatement: "Standard password vaults can be exfiltrated and cracked on high-powered GPU clusters, or extracted from plaintext memory dumps using forensic tools.",
    motivation: "To engineer a vault where encryption keys are physically bound to local machine hardware signatures and memory buffers are aggressively wiped immediately after use.",
    architectureSummary: "Derives master keys by combining the user passphrase with hardware identifiers (machine GUID, motherboard UUID). Secrets are encrypted using AES-256-GCM with distinct IVs and memory buffers are overwritten with zeros upon operation exit.",
    threatModel: "Physical device theft, forensic memory dumps (ProcDump), and offline dictionary attacks on exfiltrated vault files.",
    keyFeatures: [
      "Hardware-Bound Key Derivation: Binds the vault to the physical machine hardware, rendering stolen files inert on any other host",
      "Argon2id KDF: Memory-hard key derivation to resist GPU and ASIC-accelerated brute force",
      "AES-256-GCM: Authenticated encryption ensuring confidentiality and integrity verification",
      "Anti-Forensic Memory Scrubbing: Wipes decrypted credentials from process RAM immediately after access",
      "Zero-Cloud Architecture: 100% offline local operation with zero external telemetry"
    ],
    verifiedCapabilities: [
      "Verified: Published and active on GitHub (Kartavyajoshi/Secura-Vault)",
      "Verified: Cryptographic hardware-binding preventing decryption on mismatched machine GUIDs",
      "Verified: AES-GCM tag verification preventing ciphertext tampering"
    ],
    securityConsiderations: [
      "Mitigates memory scraping attacks by scrubbing key variables from memory",
      "Zero network listeners or outbound sockets"
    ],
    testingMethodology: "Cryptographic validation using NIST CAVP vectors; memory dumps analyzed with Volatility to verify zero plaintext credential remnants in RAM.",
    technologies: {
      core: ["Python 3.10+", "Cryptography (pyca)", "Argon2-cffi"],
      security: ["AES-256-GCM", "Argon2id", "Hardware UUID Entropy", "Anti-Forensics"],
      infrastructure: ["Windows", "Linux", "Git"]
    },
    screenshots: []
  }
];
