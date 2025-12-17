export interface Project {
  id: string;
  name: string;
  description: string;
  techStack: string[];
  githubUrl: string;
  liveUrl: string;
  image?: string;
  category: "Web" | "Mobile" | "AI" | "Other";
  createdAt: string; // ISO date string
}

export interface BlogPost {
  id: string;
  title: string;
  content: string; // Markdown
  excerpt: string;
  published: boolean;
  coverImage?: string;
  tags: string[];
  views: number;
  publishedAt: string; // ISO date string
  updatedAt: string;
}

export type ThemeType = 'minimal' | 'bold' | 'glassmorphism';

export interface UserSettings {
  profile: {
    name: string;
    email: string;
    bio: string;
    avatar?: string;
  };
  socialLinks: {
    github: string;
    linkedin: string;
    twitter: string;
    website?: string;
  };
  preferences: {
    theme: ThemeType;
    emailNotifications: boolean;
  };
}

export interface AnalyticsData {
  visitors: number;
  pageViews: number;
  bounceRate: number;
  avgSessionDuration: string;
  topPages: { path: string; views: number }[];
  visitorTrend: { date: string; visitors: number }[];
}
