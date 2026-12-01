export type ProjectCategory = 
  | 'Security Engineering'
  | 'Offensive Security'
  | 'OSINT & Recon'
  | 'Malware Analysis'
  | 'Cryptography'
  | 'Security Automation';

export interface ProjectScreenshot {
  url: string;
  caption: string;
  description?: string;
  category?: string;
}

export interface ProjectArchitectureLayer {
  name: string;
  description: string;
  technologies: string[];
  keyComponents: string[];
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  generalSummary: string;
  description: string;
  category: ProjectCategory;
  tags: string[];
  featured: boolean;
  status: 'Production' | 'Active Tool' | 'Under Active Development' | 'Stable Framework' | 'Stable Tool';
  version?: string;
  githubUrl?: string;
  isPrivateRepo?: boolean;
  liveUrl?: string;
  date: string;
  metrics?: { label: string; value: string }[];
  problemStatement: string;
  motivation: string;
  architectureSummary: string;
  architectureLayers?: ProjectArchitectureLayer[];
  threatModel?: string;
  keyFeatures: string[];
  verifiedCapabilities: string[];
  plannedFeatures?: string[];
  securityConsiderations: string[];
  testingMethodology: string;
  technologies: {
    core: string[];
    security: string[];
    infrastructure: string[];
  };
  screenshots: ProjectScreenshot[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  type?: string;
  period: string;
  current: boolean;
  highlights: string[];
  skillsUsed: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score: string;
  scoreLabel: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  date: string;
  category: 'Hall of Fame' | 'Certification' | 'Publication' | 'Ranking';
  description: string;
  highlightBadge?: string;
  link?: string;
}

export interface SkillItem {
  name: string;
  depth: 'Core Expertise' | 'Applied in Production' | 'Applied in Projects';
  summary: string;
  technologiesOrTools: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: SkillItem[];
}
