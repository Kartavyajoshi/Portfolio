import { ExperienceItem, EducationItem } from "@/types";

export const experiences: ExperienceItem[] = [
  {
    role: "Cybersecurity Intern",
    company: "ABB",
    location: "India",
    period: "Jul 2026 – Present",
    current: true,
    highlights: [
      "Run VAPT and threat modeling on enterprise and industrial systems, and rank the weaknesses we find by risk.",
      "Research vulnerabilities and write Python scripts to automate repeat security tests and widen test coverage.",
      "Collaborate with engineering teams to triage and remediate attack vectors across enterprise and operational environments."
    ],
    skillsUsed: ["VAPT", "Threat Modeling", "Python Automation", "Industrial Systems Security", "Risk Ranking", "Vulnerability Research"]
  },
  {
    role: "Cyber Resilience Intern",
    company: "Bitsware",
    location: "Ahmedabad, India (Hybrid)",
    period: "Apr 2025 – Oct 2025",
    current: false,
    highlights: [
      "Ran VAPT on a live ASP.NET/C# ERP platform and fixed the code-level vulnerabilities found, shrinking its attack surface.",
      "Built Single Sign-On (SSO) login and tightened session management to close session hijacking gaps across user workflows.",
      "Conducted secure code review and implemented defenses against authentication and authorization flaws."
    ],
    skillsUsed: ["ASP.NET / C#", "ERP VAPT", "Single Sign-On (SSO)", "Session Management", "Secure Code Review", "Authentication Hardening"]
  },
  {
    role: "AI/ML Intern",
    company: "Edunet Foundation, SAP Code Unnati (GTU)",
    location: "Ahmedabad, India",
    period: "Jan 2025 – Apr 2025",
    current: false,
    highlights: [
      "Built IMSS, a real-time incident detection system using Python, TensorFlow, and computer vision, reaching 92% detection accuracy.",
      "Trained and evaluated deep learning models for anomalous behavior detection and real-time security alerting."
    ],
    skillsUsed: ["Python", "TensorFlow", "Computer Vision", "Incident Detection", "Model Optimization"]
  }
];

export const education: EducationItem[] = [
  {
    degree: "M.Tech in Cyber Security",
    institution: "National Forensic Sciences University (NFSU), Gandhinagar",
    period: "Aug 2025 – Jul 2027",
    score: "8.95 / 10.0",
    scoreLabel: "Current CPI"
  },
  {
    degree: "B.E. in Computer Science & Engineering",
    institution: "New LJ Institute of Engineering & Technology (GTU)",
    period: "Graduated May 2025",
    score: "9.60 / 10.0",
    scoreLabel: "Graduating CGPA"
  }
];
