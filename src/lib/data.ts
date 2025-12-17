import { Project, BlogPost, UserSettings, AnalyticsData } from './types';

export const initialProjects: Project[] = [
    {
        id: '1',
        name: 'AI Invoice Extraction',
        description: 'Full-stack application for AI-powered invoice extraction and management using GPT-4o-mini.',
        techStack: ['FastAPI', 'MongoDB', 'React', 'GPT-4'],
        githubUrl: 'https://github.com/byam11123/ai-extractor',
        liveUrl: '#',
        category: 'AI',
        createdAt: new Date('2024-11-15').toISOString(),
    },
    {
        id: '2',
        name: 'Education Management System',
        description: 'Admission system with document verification and automated WhatsApp notifications for students.',
        techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'WhatsApp API'],
        githubUrl: '#',
        liveUrl: '#',
        category: 'Web',
        createdAt: new Date('2024-10-01').toISOString(),
    },
    {
        id: '3',
        name: 'ERP Management System',
        description: 'Comprehensive Enterprise Resource Planning system for multi-industry implementations with real-time analytics.',
        techStack: ['Node.js', 'React', 'PostgreSQL', 'Docker'],
        githubUrl: '#',
        liveUrl: '#',
        category: 'Web',
        createdAt: new Date('2024-09-10').toISOString(),
    },
];

export const initialBlogPosts: BlogPost[] = [
    {
        id: '1',
        title: 'Building with Next.js and Supabase',
        excerpt: 'A comprehensive guide to building modern full-stack applications with Next.js and Supabase.',
        content: `# Building with Next.js and Supabase\n\nNext.js and Supabase are a match made in heaven...`,
        published: true,
        tags: ['Next.js', 'Supabase', 'Web Dev'],
        views: 1250,
        publishedAt: new Date('2025-12-15').toISOString(),
        updatedAt: new Date('2025-12-15').toISOString(),
    },
    {
        id: '2',
        title: 'AI Integration in Web Apps',
        excerpt: 'Learn how to integrate AI models and LLM APIs into your web applications.',
        content: `# AI Integration\n\nIntegrating AI is easier than ever...`,
        published: true,
        tags: ['AI', 'GPT-4', 'React'],
        views: 980,
        publishedAt: new Date('2025-12-05').toISOString(),
        updatedAt: new Date('2025-12-05').toISOString(),
    },
];

export const initialSettings: UserSettings = {
    profile: {
        name: 'Byamkesh Kaiwartya',
        email: 'your.email@example.com',
        bio: 'Full-Stack Developer | System Design Enthusiast | Building at Barbrik',
    },
    socialLinks: {
        github: 'https://github.com/',
        linkedin: 'https://linkedin.com/',
        twitter: 'https://twitter.com/',
        website: 'https://yourportfolio.com',
    },
    preferences: {
        theme: 'minimal',
        emailNotifications: true,
    },
};

export const mockAnalytics: AnalyticsData = {
    visitors: 12500,
    pageViews: 45000,
    bounceRate: 42.5,
    avgSessionDuration: '2m 15s',
    topPages: [
        { path: '/', views: 12000 },
        { path: '/projects/ai-invoice', views: 5000 },
        { path: '/blog/nextjs-guide', views: 3500 },
    ],
    visitorTrend: [
        { date: '2025-12-10', visitors: 800 },
        { date: '2025-12-11', visitors: 950 },
        { date: '2025-12-12', visitors: 1100 },
        { date: '2025-12-13', visitors: 1050 },
        { date: '2025-12-14', visitors: 1300 },
        { date: '2025-12-15', visitors: 1500 },
        { date: '2025-12-16', visitors: 1450 },
    ],
};
