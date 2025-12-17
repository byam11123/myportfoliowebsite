"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Project } from '@/lib/types';
import { RiGithubLine, RiGlobalLine, RiArrowRightUpLine } from 'react-icons/ri';

interface ProjectCardProps {
    project: Project;
}

export const ProjectCard = ({ project }: ProjectCardProps) => {
    return (
        <div className="group relative rounded-2xl overflow-hidden bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 transition-all hover:shadow-xl hover:shadow-orange-500/10 hover:-translate-y-1">
            {/* Aspect Ratio Container for Image Placeholder */}
            <div className="aspect-video bg-gray-200 dark:bg-gray-800 relative overflow-hidden">
                {/* Placeholder Gradient since no real images yet */}
                <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-800 dark:to-gray-700 group-hover:scale-105 transition-transform duration-500"></div>

                <div className="absolute inset-0 flex items-center justify-center text-gray-400 dark:text-gray-600 font-bold text-lg opacity-50">
                    Project Preview
                </div>
            </div>

            <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <span className="text-xs font-semibold tracking-wider text-orange-600 uppercase mb-2 block">
                            {project.category}
                        </span>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-orange-600 transition-colors">
                            {project.name}
                        </h3>
                    </div>
                    <div className="flex gap-2">
                        {project.githubUrl && (
                            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400 transition-colors">
                                <RiGithubLine />
                            </a>
                        )}
                        {project.liveUrl && (
                            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400 transition-colors">
                                <RiGlobalLine />
                            </a>
                        )}
                    </div>
                </div>

                <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-2 mb-6">
                    {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                    {project.techStack.slice(0, 3).map((tech) => (
                        <span key={tech} className="px-2 py-1 text-xs font-medium rounded-md bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300">
                            {tech}
                        </span>
                    ))}
                    {project.techStack.length > 3 && (
                        <span className="px-2 py-1 text-xs font-medium rounded-md bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300">
                            +{project.techStack.length - 3}
                        </span>
                    )}
                </div>

                <Link href={`/work/${project.id}`} className="inline-flex items-center text-sm font-medium text-orange-600 hover:text-orange-700 transition-colors">
                    View Case Study <RiArrowRightUpLine className="ml-1" />
                </Link>
            </div>
        </div>
    );
};
