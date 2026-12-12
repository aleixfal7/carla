export type Language = 'ca' | 'es' | 'en';

export type ProjectFolder = 'classe' | 'extra';

export type LocalizedText = Record<Language, string>;
export type LocalizedList = Record<Language, string[]>;

export interface ProjectDeliverable {
  id: string;
  title: LocalizedText;
  caption: LocalizedText;
  image: string;
  aspect?: 'landscape' | 'portrait' | 'square';
}

export interface BundledProjectPart {
  id: string;
  index: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  pages: string[];
  pdfUrl?: string;
}

export interface PortfolioProject {
  id: string;
  index: string;
  slug: string;
  folder: ProjectFolder;
  title: string;
  category: LocalizedText;
  subject: LocalizedText;
  year: string;
  clientOrBrief: LocalizedText;
  tagline: LocalizedText;
  coverImage: string;
  videoSrc?: string;
  pdfUrl?: string;
  accentColor: string;
  tags: string[];
  challenge: LocalizedText;
  insight: LocalizedText;
  strategy: LocalizedText;
  results: LocalizedList;
  deliverables: ProjectDeliverable[];
  subSections: LocalizedList;
  /** Optional 4-in-1 sub-projects bundle (e.g. Place Branding Els Pirineus) */
  bundledParts?: BundledProjectPart[];
}

export interface DiscFolderCard {
  id: 'classe' | 'extra' | 'cv';
  index: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  badge: LocalizedText;
  coverImage: string;
  targetSection: 'projectes' | 'cv';
  targetFolder?: ProjectFolder;
}

export interface ExperienceItem {
  id: string;
  role: LocalizedText;
  organization: string;
  period: string;
  location: string;
  summary: LocalizedText;
  type: 'experience' | 'education';
}

export interface SkillGroup {
  id: string;
  title: LocalizedText;
  items: {
    name: string;
    detail: LocalizedText;
  }[];
}

export interface LanguageSkill {
  language: LocalizedText;
  level: LocalizedText;
  note: LocalizedText;
}

export interface PortfolioProfile {
  fullName: string;
  shortName: string;
  degree: LocalizedText;
  university: string;
  universityUrl: string;
  city: string;
  email: string;
  phone: string;
  whatsappUrl: string;
  linkedinUrl: string;
  instagramUrl: string;
  portraitImage: string;
  cvImage: string;
  cvPdfUrl: string;
  heroTitleStart: LocalizedText;
  heroTitleItalic: LocalizedText;
  heroSubtitle: LocalizedText;
  manifestoQuote: LocalizedText;
  aboutParagraphs: LocalizedList;
  availability: {
    badge: LocalizedText;
    period: LocalizedText;
    schedule: LocalizedText;
    hours: LocalizedText;
  };
}

export interface PortfolioData {
  profile: PortfolioProfile;
  projects: PortfolioProject[];
  timeline: ExperienceItem[];
  languages: LanguageSkill[];
  tools: SkillGroup;
  competencies: SkillGroup;
}
