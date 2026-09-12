export type ThemeMode = 'light' | 'dark';

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  liveUrl?: string;
  githubUrl?: string;
  category: 'Full-Stack' | 'AI & ML' | 'Web Apps' | 'Database';
  featured: boolean;
  highlights: string[];
  imageBg: string; // Color gradient/pattern descriptor
}

export interface Internship {
  id: string;
  company: string;
  role: string;
  duration: string;
  period: string;
  description: string;
  skills: string[];
  highlights: string[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  year: string;
  grade: string;
  details?: string;
  icon?: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  type: string;
  badge: string;
}

export interface SkillCategory {
  categoryName: string;
  skills: string[];
  description: string;
}

export interface ResumeData {
  name: string;
  title: string;
  subTitle: string;
  location: string;
  phone: string;
  phoneFull: string;
  email: string;
  linkedin: string;
  linkedinFullUrl: string;
  github: string;
  githubFullUrl: string;
  careerObjective: string;
  uploadedResumePdf?: string; // base64 Data URL or blob URL
  uploadedResumeFileName?: string;
  uploadedResumeDate?: string;
  uploadedResumeSize?: string;
  education: Education[];
  internships: Internship[];
  projects: Project[];
  skills: {
    languages: string[];
    webFrameworks: string[];
    coreCS: string[];
    softSkills: string[];
  };
  certifications: Certification[];
}
