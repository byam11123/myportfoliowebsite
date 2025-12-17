import { Project, BlogPost, UserSettings } from './types';
import { initialProjects, initialBlogPosts, initialSettings } from './data';

const KEYS = {
    PROJECTS: 'portfolio_projects',
    BLOG_POSTS: 'portfolio_blog_posts',
    SETTINGS: 'portfolio_settings',
    THEME: 'portfolio_theme_mode',
};

export const storage = {
    getProjects: (): Project[] => {
        if (typeof window === 'undefined') return initialProjects;
        const data = localStorage.getItem(KEYS.PROJECTS);
        return data ? JSON.parse(data) : initialProjects;
    },

    saveProjects: (projects: Project[]) => {
        if (typeof window === 'undefined') return;
        localStorage.setItem(KEYS.PROJECTS, JSON.stringify(projects));
    },

    getBlogPosts: (): BlogPost[] => {
        if (typeof window === 'undefined') return initialBlogPosts;
        const data = localStorage.getItem(KEYS.BLOG_POSTS);
        return data ? JSON.parse(data) : initialBlogPosts;
    },

    saveBlogPosts: (posts: BlogPost[]) => {
        if (typeof window === 'undefined') return;
        localStorage.setItem(KEYS.BLOG_POSTS, JSON.stringify(posts));
    },

    getSettings: (): UserSettings => {
        if (typeof window === 'undefined') return initialSettings;
        const data = localStorage.getItem(KEYS.SETTINGS);
        return data ? JSON.parse(data) : initialSettings;
    },

    saveSettings: (settings: UserSettings) => {
        if (typeof window === 'undefined') return;
        localStorage.setItem(KEYS.SETTINGS, JSON.stringify(settings));
    },

    getThemeMode: (): 'light' | 'dark' => {
        if (typeof window === 'undefined') return 'dark';
        return (localStorage.getItem(KEYS.THEME) as 'light' | 'dark') || 'dark';
    },

    saveThemeMode: (mode: 'light' | 'dark') => {
        if (typeof window === 'undefined') return;
        localStorage.setItem(KEYS.THEME, mode);
    }
};
