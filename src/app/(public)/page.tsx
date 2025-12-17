"use client";

import { Hero } from "@/components/public/Hero";
import { FeaturedProjects } from "@/components/public/FeaturedProjects";

export default function HomePage() {
    return (
        <>
            <Hero />
            <FeaturedProjects />

            {/* About / Skills Section Snippet */}
            <section className="py-24 bg-gray-50 dark:bg-zinc-900/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-bold mb-6">Built with Modern Tech</h2>
                    <div className="flex flex-wrap justify-center gap-4 text-gray-500 dark:text-gray-400 font-mono text-sm">
                        <span className="px-4 py-2 bg-white dark:bg-black rounded-full border border-gray-200 dark:border-gray-800">Next.js 14</span>
                        <span className="px-4 py-2 bg-white dark:bg-black rounded-full border border-gray-200 dark:border-gray-800">TypeScript</span>
                        <span className="px-4 py-2 bg-white dark:bg-black rounded-full border border-gray-200 dark:border-gray-800">Tailwind CSS</span>
                        <span className="px-4 py-2 bg-white dark:bg-black rounded-full border border-gray-200 dark:border-gray-800">Framer Motion</span>
                        <span className="px-4 py-2 bg-white dark:bg-black rounded-full border border-gray-200 dark:border-gray-800">React Server Components</span>
                    </div>
                </div>
            </section>
        </>
    );
}
