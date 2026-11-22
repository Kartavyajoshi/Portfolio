import { SkillCategory } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    id: "offensive-security",
    title: "Offensive Security & VAPT",
    description: "Vulnerability assessment, penetration testing, exploitation, post-exploitation, and threat modeling.",
    skills: [
      {
        name: "Vulnerability Assessment & Penetration Testing (VAPT)",
        depth: "Core Expertise",
        summary: "Conducting systematic penetration testing and vulnerability assessments across enterprise ERP applications, industrial control systems, and network perimeters.",
        technologiesOrTools: ["VAPT", "Exploitation", "Post-Exploitation", "Privilege Escalation", "Threat Modeling", "OWASP Top 10"]
      },
      {
        name: "Operational Technology (OT) & ICS Assessment",
        depth: "Applied in Production",
        summary: "Hands-on vulnerability assessment, threat modeling, and security testing of industrial control systems (ICS/SCADA), OT gateways, and cyber-physical architectures at ABB.",
        technologiesOrTools: ["OT Assessment", "ICS/SCADA", "Industrial Protocol Security", "Threat Modeling", "Control Network Hardening", "IEC 62443"]
      },
      {
        name: "Security Testing Toolchain",
        depth: "Core Expertise",
        summary: "Proficient hands-on operation of industry-standard offensive security tools for network scanning, vulnerability analysis, and web interception.",
        technologiesOrTools: ["Metasploit", "Burp Suite", "Nessus", "OpenVAS", "Nmap", "Wireshark", "Hydra", "Nikto", "Gobuster"]
      },
      {
        name: "Exploit Engineering & Automation",
        depth: "Applied in Production",
        summary: "Writing custom Python and Bash tools for automating exploitation workflows, credential harvesting, and repeat security test suites.",
        technologiesOrTools: ["Python Security Scripting", "Bash Automation", "Metasploitable2", "Android Testing", "Anti-Forensics"]
      }
    ]
  },
  {
    id: "malware-forensics",
    title: "Malware Analysis & Digital Forensics",
    description: "Dissecting malicious binaries, extracting indicators of compromise (IOCs), and digital forensic investigation.",
    skills: [
      {
        name: "Static Malware Analysis & PE Inspection",
        depth: "Core Expertise",
        summary: "Inspecting Windows Portable Executable (PE) headers, import/export tables, calculating section Shannon entropy to detect packing, and disassembly.",
        technologiesOrTools: ["Static Analysis", "PE Header Inspection", "Shannon Section Entropy", "Disassembly", "Hex Analysis"]
      },
      {
        name: "YARA Heuristics & IOC Extraction",
        depth: "Applied in Production",
        summary: "Authoring custom YARA signature rules, extracting IOCs (IPs, domains, registry keys), and classifying threat capabilities.",
        technologiesOrTools: ["YARA Rules", "IOC Extraction", "String Extraction", "Threat Classification"]
      },
      {
        name: "Forensic Investigation & Autopsy",
        depth: "Core Expertise",
        summary: "Hands-on digital forensics, artifact recovery, timeline reconstruction, and evidence extraction using Autopsy and forensic frameworks.",
        technologiesOrTools: ["Autopsy", "Digital Forensics", "Artifact Carving", "Timeline Analysis", "Log Forensics"]
      }
    ]
  },
  {
    id: "soc-frameworks",
    title: "SOC Operations & Security Frameworks",
    description: "SIEM telemetry monitoring, intrusion detection, security baseline mapping, and incident triage.",
    skills: [
      {
        name: "SIEM & Security Operations",
        depth: "Core Expertise",
        summary: "Configuring SIEM log pipelines, monitoring security events, triaging alerts, and investigating malicious activities.",
        technologiesOrTools: ["Splunk", "Wazuh", "SIEM", "IDS/IPS", "Incident Response", "Log Triage"]
      },
      {
        name: "Security Frameworks & Standards",
        depth: "Core Expertise",
        summary: "Aligning offensive and defensive testing with global cybersecurity frameworks, compliance baselines, and vulnerability taxonomies.",
        technologiesOrTools: ["MITRE ATT&CK", "OWASP Top 10", "CVE / CWE", "CIS Benchmarks", "NIST SP 800-53", "DISA STIG"]
      },
      {
        name: "Incident Detection & Anomaly Analysis",
        depth: "Applied in Production",
        summary: "Building automated log correlation engines and machine learning anomaly detection models to detect unauthorized behavior.",
        technologiesOrTools: ["Log Correlation", "Heuristic Rules", "Anomaly Detection", "TensorFlow", "Computer Vision"]
      }
    ]
  },
  {
    id: "osint-programming",
    title: "OSINT & Security Engineering",
    description: "Passive intelligence gathering, attack surface enumeration, and security tool development.",
    skills: [
      {
        name: "Open Source Intelligence (OSINT)",
        depth: "Core Expertise",
        summary: "Automating passive reconnaissance and attack surface discovery across external intelligence providers and certificate logs without touching target perimeters.",
        technologiesOrTools: ["Shodan", "VirusTotal", "WHOIS", "WAF Detection", "Certificate Transparency", "DNS Forensics"]
      },
      {
        name: "Programming & Tool Development",
        depth: "Core Expertise",
        summary: "Engineering custom security platforms, diagnostic tools, and exploitation frameworks in systems and scripting languages.",
        technologiesOrTools: ["Python", "Bash", "SQL", "JavaScript", "PowerShell", "Win32 APIs"]
      },
      {
        name: "Applied Cryptography & Anti-Forensics",
        depth: "Applied in Projects",
        summary: "Implementing memory-hard key derivation, hardware-bound machine GUID entropy, and authenticated encryption for local secret vaults.",
        technologiesOrTools: ["Argon2id", "AES-256-GCM", "Hardware-Bound Entropy", "Memory Scrubbing"]
      }
    ]
  }
];
