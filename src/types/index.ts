export interface PersonalInfo {
  fullName: string;
  role: string;
  bio: string;
  email: string;
  phone: string;
  location: string;
  websiteUrl: string;
  githubUrl: string;
  linkedinUrl: string;
  twitterUrl: string;
  avatarUrl: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  projectUrl: string;
  githubUrl: string;
  tags: string[];
}

export interface Skill {
  id: string;
  name: string;
  level: number; // 0-100
  category: string;
}

export interface PortfolioData {
  personalInfo: PersonalInfo;
  experience: Experience[];
  projects: Project[];
  skills: Skill[];
  theme: 'light' | 'dark' | 'system';
}

export const defaultPortfolioData: PortfolioData = {
  personalInfo: {
    fullName: '',
    role: '',
    bio: '',
    email: '',
    phone: '',
    location: '',
    websiteUrl: '',
    githubUrl: '',
    linkedinUrl: '',
    twitterUrl: '',
    avatarUrl: ''
  },
  experience: [],
  projects: [],
  skills: [],
  theme: 'system',
};
