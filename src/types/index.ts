export interface CVData {
  name: string;
  title: string;
  location: string;
  email: string;
  phone: string;
  linkedin?: string;
  github?: string;
  instagram?: string;
  portfolio?: string;
  metrics?: Metric[];
  professionalProfile: string;
  workExperience: WorkExperience[];
  projects: Project[];
  education: Education[];
  freelanceClients?: FreelanceClient[];
  technicalSkills: TechnicalSkills;
  skillGroups?: SkillGroup[];
  interpersonalSkills: string[];
  aboutMe?: {
    /** Public path to a real portrait, e.g. "/me.jpg". Falls back to the brand mark */
    photo?: string;
    description: string[];
  };
}

export interface WorkExperience {
  position: string;
  company: string;
  duration: string;
  description: string;
}

export interface Project {
  title: string;
  description: string;
  technologies?: string[];
  image?: string;
  url?: string;
  github?: string;
  status?: 'active' | 'completed' | 'archived';
  category?: ProjectCategory;
  /** The problem the project solves, one sentence (case-study framing) */
  problem?: string;
  /** Individual contribution, only when documented */
  responsibility?: string;
  /** Documented technical choices, without inferred ownership */
  decisions?: string[];
  /** Confirmed context; independent from the technical category */
  origin?: 'personal' | 'academic' | 'research' | 'professional';
  /** Measurable result, only when there is a real one to report */
  outcome?: string;
  featured?: boolean;
  highlights?: string[];
}

export type ProjectCategory = 'geo' | 'ai' | 'iot' | 'web' | 'tooling';

/** Client work done as a freelancer (projects that belong to the client) */
export interface FreelanceClient {
  name: string;
  /** Short category label, e.g. "WMS" */
  kind: string;
  summary: string;
  contributions: string[];
}

export interface Education {
  degree: string;
  institution: string;
  duration: string;
}

export interface TechnicalSkills {
  frontend: string[];
  backend: string[];
  databases: string[];
  tools: string[];
  dataAnalysis: string[];
  design: string[];
  methodologies: string[];
  languages: string[];
}

export type SkillGroupId =
  | 'frontend'
  | 'backend'
  | 'databases'
  | 'architecture'
  | 'integrations'
  | 'deployment'
  | 'leadership';

/** Technologies/tools and demonstrated responsibilities are intentionally separate. */
export interface SkillGroup {
  id: SkillGroupId;
  technologies: string[];
  competencies: string[];
}

export type Language = 'es' | 'en';

export interface Metric {
  value: string;
  labelEs: string;
  labelEn: string;
}
