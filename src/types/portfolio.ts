export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'AI / GenAI & RAG' | 'Machine Learning & Predictive' | 'Full-Stack & Systems' | 'IoT & Security';
  description: string;
  longDescription?: string;
  tags: string[];
  metrics: string[];
  githubUrl: string;
  liveUrl?: string;
  featured: boolean;
  accentColor: string;
  timeline?: string;
  contributions?: string[];
  testResults?: string[];
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: Array<{
    name: string;
    highlight?: boolean;
    tag?: string;
  }>;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  description: string;
  technologies: string[];
  highlights?: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score: string;
  location: string;
  coursework?: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  badgeType?: string;
}

export interface AchievementItem {
  title: string;
  event: string;
  description: string;
  role?: string;
}

export type ActiveSection = 'home' | 'about' | 'skills' | 'projects' | 'connect';
