"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { RiDownloadLine, RiBriefcaseLine, RiCodeBoxLine, RiCpuLine } from 'react-icons/ri';

export default function AboutPage() {
    return (
        <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Bio Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24 items-center">
                <div>
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8">
                        About <span className="text-orange-600">Me.</span>
                    </h1>
                    <div className="prose dark:prose-invert text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                        <p className="mb-6">
                            Hi, I'm <strong className="text-gray-900 dark:text-white">Byamkesh Kaiwartya</strong>, a passionate Full Stack Developer and System Design Enthusiast. I specialize in building scalable web applications and exploring the potential of AI-driven solutions.
                        </p>
                        <p className="mb-6">
                            My journey in tech is driven by a curiosity to understand how complex systems work and a desire to build tools that solve real-world problems. Whether it's architecting a robust backend or crafting an intuitive user interface, I love the entire process of bringing ideas to life.
                        </p>
                        <p>
                            Currently, I'm building at <strong className="text-gray-900 dark:text-white">Barbrik</strong>, where I apply my skills to create impactful digital products. When I'm not coding, you can find me exploring new technologies, contributing to open source, or sharing my learnings through writing.
                        </p>
                    </div>

                    <div className="mt-8">
                        <Button className="rounded-full">
                            <RiDownloadLine className="mr-2" /> Download Resume
                        </Button>
                    </div>
                </div>

                <div className="relative">
                    <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-800 relative group border border-gray-200 dark:border-gray-800">
                        <Image
                            src="/profile.png"
                            alt="Byamkesh Kaiwartya"
                            fill
                            className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500 ease-in-out scale-100 group-hover:scale-105"
                            priority
                            unoptimized
                        />
                        {/* Overlay gradient for better text readability if needed, or just aesthetic */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-40 transition-opacity duration-500"></div>
                    </div>
                    {/* Decorative elements */}
                    <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-orange-100 dark:bg-orange-900/30 rounded-full blur-3xl -z-10"></div>
                    <div className="absolute -top-6 -left-6 w-48 h-48 bg-blue-100 dark:bg-blue-900/30 rounded-full blur-3xl -z-10"></div>
                </div>
            </div>

            {/* Experience / What I Do */}
            <div className="mb-24">
                <h2 className="text-3xl font-bold mb-12">What I Do</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="p-8 rounded-2xl bg-gray-50 dark:bg-zinc-900/50 border border-gray-100 dark:border-gray-800 hover:border-orange-200 dark:hover:border-orange-900/50 transition-colors">
                        <div className="w-12 h-12 bg-white dark:bg-gray-800 rounded-xl flex items-center justify-center text-orange-600 mb-6 shadow-sm">
                            <RiCodeBoxLine className="text-2xl" />
                        </div>
                        <h3 className="text-xl font-bold mb-4">Web Development</h3>
                        <p className="text-gray-600 dark:text-gray-400">
                            Building modern, responsive, and performant web applications using React, Next.js, and TypeScript.
                        </p>
                    </div>

                    <div className="p-8 rounded-2xl bg-gray-50 dark:bg-zinc-900/50 border border-gray-100 dark:border-gray-800 hover:border-orange-200 dark:hover:border-orange-900/50 transition-colors">
                        <div className="w-12 h-12 bg-white dark:bg-gray-800 rounded-xl flex items-center justify-center text-blue-600 mb-6 shadow-sm">
                            <RiCpuLine className="text-2xl" />
                        </div>
                        <h3 className="text-xl font-bold mb-4">System Design</h3>
                        <p className="text-gray-600 dark:text-gray-400">
                            Designing scalable architectures and efficient backend systems to handle complex data and high traffic.
                        </p>
                    </div>

                    <div className="p-8 rounded-2xl bg-gray-50 dark:bg-zinc-900/50 border border-gray-100 dark:border-gray-800 hover:border-orange-200 dark:hover:border-orange-900/50 transition-colors">
                        <div className="w-12 h-12 bg-white dark:bg-gray-800 rounded-xl flex items-center justify-center text-purple-600 mb-6 shadow-sm">
                            <RiBriefcaseLine className="text-2xl" />
                        </div>
                        <h3 className="text-xl font-bold mb-4">Product Engineering</h3>
                        <p className="text-gray-600 dark:text-gray-400">
                            Translating business requirements into technical solutions and delivering high-quality software products.
                        </p>
                    </div>
                </div>
            </div>

            {/* Tech Stack Grid */}
            <div>
                <h2 className="text-3xl font-bold mb-12">Technical Toolkit</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    {['JavaScript', 'TypeScript', 'React', 'Next.js', 'Node.js', 'Tailwind', 'MongoDB', 'PostgreSQL', 'Docker', 'AWS', 'Git', 'Figma'].map((tech) => (
                        <div key={tech} className="flex items-center justify-center p-4 rounded-lg bg-gray-50 dark:bg-zinc-900 border border-gray-100 dark:border-gray-800 font-medium text-gray-700 dark:text-gray-300">
                            {tech}
                        </div>
                    ))}
                </div>
            </div>

            {/* CTA */}
            <div className="mt-24 text-center p-12 rounded-3xl bg-gray-900 dark:bg-zinc-900 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-orange-600/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                <div className="relative z-10">
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to work together?</h2>
                    <p className="text-gray-300 mb-8 max-w-xl mx-auto">
                        I'm always looking for interesting projects and thoughtful people to collaborate with.
                    </p>
                    <Link href="/contact">
                        <Button size="lg" className="bg-white text-black hover:bg-gray-100 border-0">
                            Get in Touch
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
