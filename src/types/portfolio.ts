export interface ExperiencePosition {
  id: string;
  company: string;
  title: string;
  startDate: string; // e.g., "Sep 2022"
  endDate: string | null; // null means "Present"
  achievements: string[];
  subProjects?: SubProject[];
}

export interface SubProject {
  name: string;
  description: string;
  achievements: string[];
}

export interface SkillCategoryData {
  id: string;
  name: string;
  icon: string; // Icon identifier for the category
  skills: string[];
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  expiryDate: string | null;
  isAWS: boolean; // Flag for AWS-specific styling
}

export interface Education {
  degree: string;
  institution: string;
  startDate: string;
  endDate: string;
  gpa: string;
}

export interface ContactMethod {
  type: 'email' | 'phone' | 'linkedin' | 'website' | 'location';
  label: string;
  value: string;
  href: string; // Full URL or protocol link
  icon: string;
  isExternal: boolean; // Opens in new tab if true
}

export interface PortfolioData {
  personal: {
    name: string;
    title: string;
    tagline: string;
    summary: string;
  };
  experience: ExperiencePosition[];
  skills: SkillCategoryData[];
  certifications: Certification[];
  education: Education;
  contact: ContactMethod[];
}
