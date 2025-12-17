"use client";

import React from 'react';
import { useData } from '@/context/DataContext';
import { ProjectCard } from '@/components/public/ProjectCard';

export default function WorkPage() {
    const { projects } = useData();

    return (
        <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12">
                <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">
                    All Work<span className="text-orange-600">.</span>
                </h1>
                <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl">
                    A showcase of my projects, experiments, and contributions to the open source community.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                ))}
            </div>
        </div>
    );
}
