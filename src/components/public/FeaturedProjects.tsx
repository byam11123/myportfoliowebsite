"use client";

import React from 'react';
import { useData } from '@/context/DataContext';
import { ProjectCard } from './ProjectCard';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import { RiArrowRightLine } from 'react-icons/ri';

export const FeaturedProjects = () => {
    const { projects } = useData();
    const featured = projects.slice(0, 3); // Show top 3

    return (
        <section id="work" className="py-24 bg-white dark:bg-black">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-end mb-12">
                    <div>
                        <h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-4">
                            Selected Work
                        </h2>
                        <p className="text-gray-600 dark:text-gray-400 max-w-xl">
                            A collection of projects exploring the intersection of design and technology.
                        </p>
                    </div>
                    <Link href="/work" className="hidden md:block">
                        <Button variant="ghost" className="text-lg">
                            View All Projects <RiArrowRightLine className="ml-2" />
                        </Button>
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {featured.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </div>

                <div className="mt-12 text-center md:hidden">
                    <Link href="/work">
                        <Button variant="outline" className="w-full">
                            View All Projects
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    );
};
