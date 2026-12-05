export type AcademicRole = 'professor' | 'teacher' | 'hod' | 'principal' | 'dean';

export type SectionId =
  | 'about'
  | 'education'
  | 'experience'
  | 'research'
  | 'publications'
  | 'teaching'
  | 'achievements'
  | 'leadership'
  | 'conferences'
  | 'gallery'
  | 'testimonials'
  | 'contact';

export interface SectionConfig {
  id: SectionId;
  navLabel: string;
  heading: string;
  enabled: boolean;
}

export interface KeyMetric {
  label: string;
  value: string;
  detail: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  specialization: string;
  institution: string;
  year: string;
  achievements: string;
  certifications?: string[];
}

export interface ExperienceItem {
  id: string;
  designation: string;
  institution: string;
  department: string;
  duration: string;
  current?: boolean;
  responsibilities: string[];
  leadershipContributions: string[];
}

export interface ResearchProject {
  id: string;
  title: string;
  role: string;
  fundingOrBody: string;
  period: string;
  summary: string;
}

export type PublicationType = 'journal' | 'conference' | 'book' | 'article';

export interface PublicationItem {
  id: string;
  title: string;
  authors: string;
  venue: string;
  year: number;
  type: PublicationType;
  doi?: string;
  url?: string;
  citations?: number;
  abstract: string;
  volumeIssue?: string;
}

export interface CourseItem {
  id: string;
  code: string;
  title: string;
  level: string;
  summary: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  category: 'Award' | 'Fellowship' | 'Recognition' | 'Institutional' | 'Certification';
  issuer: string;
  year: string;
  description: string;
}

export interface CommitteeItem {
  id: string;
  role: string;
  body: string;
  period: string;
}

export interface StrategicInitiative {
  id: string;
  title: string;
  outcome: string;
  year: string;
}

export interface ConferenceItem {
  id: string;
  title: string;
  eventRole: string;
  type: 'International Conference' | 'Faculty Development' | 'Keynote Lecture' | 'Workshop' | 'Collaboration';
  organizer: string;
  location: string;
  year: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  year: string;
  location: string;
  caption: string;
  imageUrl: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  affiliation: string;
  category: 'Student' | 'Colleague' | 'Research Scholar' | 'Academic Collaborator';
}

export interface ContactInfo {
  email: string;
  phone?: string;
  institutionalAddress: string;
  officeHours?: string;
  linkedin?: string;
  googleScholar?: string;
  orcid?: string;
  researchGate?: string;
}

export interface PortfolioData {
  role: AcademicRole;
  roleTitle: string;
  fullName: string;
  monogram: string;
  designation: string;
  department: string;
  institution: string;
  institutionalSubtext: string;
  specialization: string;
  shortIntro: string;
  portraitUrl: string;
  primaryColor: string;
  accentColor: string;
  keyMetrics: KeyMetric[];
  about: {
    biography: string[];
    teachingPhilosophy: string;
    mission: string;
    expertiseAreas: string[];
    academicInterests: string[];
    highlights: string[];
  };
  education: EducationItem[];
  experience: ExperienceItem[];
  research: {
    overview: string;
    domains: string[];
    ongoingFocus: string[];
    projects: ResearchProject[];
    labContributions: string[];
  };
  publications: PublicationItem[];
  teaching: {
    methodology: string;
    mentorshipSummary: string;
    courses: CourseItem[];
    workshopsAndTraining: string[];
    curriculumDevelopment: string[];
  };
  achievements: AchievementItem[];
  leadership: {
    overview: string;
    accreditationContributions: string[];
    committees: CommitteeItem[];
    strategicInitiatives: StrategicInitiative[];
  };
  conferences: ConferenceItem[];
  gallery: GalleryItem[];
  testimonials: TestimonialItem[];
  contact: ContactInfo;
  sections: SectionConfig[];
}
