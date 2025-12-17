"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { Project, BlogPost, UserSettings, AnalyticsData } from "@/lib/types";
import { storage } from "@/lib/storage";
import { mockAnalytics } from "@/lib/data";

interface DataContextType {
    projects: Project[];
    addProject: (project: Project) => void;
    updateProject: (project: Project) => void;
    deleteProject: (id: string) => void;

    blogPosts: BlogPost[];
    addBlogPost: (post: BlogPost) => void;
    updateBlogPost: (post: BlogPost) => void;
    deleteBlogPost: (id: string) => void;

    settings: UserSettings;
    updateSettings: (settings: UserSettings) => void;

    analytics: AnalyticsData;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: React.ReactNode }) {
    const [projects, setProjects] = useState<Project[]>([]);
    const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
    const [settings, setSettings] = useState<UserSettings | null>(null);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setProjects(storage.getProjects());
        setBlogPosts(storage.getBlogPosts());
        setSettings(storage.getSettings());
        setMounted(true);
    }, []);

    const addProject = (project: Project) => {
        const newProjects = [project, ...projects];
        setProjects(newProjects);
        storage.saveProjects(newProjects);
    };

    const updateProject = (project: Project) => {
        const newProjects = projects.map((p) => (p.id === project.id ? project : p));
        setProjects(newProjects);
        storage.saveProjects(newProjects);
    };

    const deleteProject = (id: string) => {
        const newProjects = projects.filter((p) => p.id !== id);
        setProjects(newProjects);
        storage.saveProjects(newProjects);
    };

    const addBlogPost = (post: BlogPost) => {
        const newPosts = [post, ...blogPosts];
        setBlogPosts(newPosts);
        storage.saveBlogPosts(newPosts);
    };

    const updateBlogPost = (post: BlogPost) => {
        const newPosts = blogPosts.map((p) => (p.id === post.id ? post : p));
        setBlogPosts(newPosts);
        storage.saveBlogPosts(newPosts);
    };

    const deleteBlogPost = (id: string) => {
        const newPosts = blogPosts.filter((p) => p.id !== id);
        setBlogPosts(newPosts);
        storage.saveBlogPosts(newPosts);
    };

    const updateSettings = (newSettings: UserSettings) => {
        setSettings(newSettings);
        storage.saveSettings(newSettings);
    };

    if (!mounted || !settings) {
        return null;
    }

    return (
        <DataContext.Provider
            value={{
                projects,
                addProject,
                updateProject,
                deleteProject,
                blogPosts,
                addBlogPost,
                updateBlogPost,
                deleteBlogPost,
                settings,
                updateSettings,
                analytics: mockAnalytics,
            }}
        >
            {children}
        </DataContext.Provider>
    );
}

export function useData() {
    const context = useContext(DataContext);
    if (context === undefined) {
        throw new Error("useData must be used within a DataProvider");
    }
    return context;
}
