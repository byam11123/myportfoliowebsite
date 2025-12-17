"use client";

import React from 'react';
import { useData } from '@/context/DataContext';
import Link from 'next/link';

export default function WritingPage() {
    const { blogPosts } = useData();
    const publishedPosts = blogPosts.filter(post => post.published);

    return (
        <div className="py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-16">
                <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">
                    Writing<span className="text-orange-600">.</span>
                </h1>
                <p className="text-xl text-gray-600 dark:text-gray-400">
                    Thoughts on software engineering, design, and building products.
                </p>
            </div>

            <div className="space-y-12">
                {publishedPosts.map((post) => (
                    <Link key={post.id} href={`/writing/${post.id}`} className="block group">
                        <article className="border-b border-gray-100 dark:border-gray-800 pb-12 transition-all hover:translate-x-2">
                            <div className="flex flex-col md:flex-row md:items-baseline gap-2 mb-2">
                                <time className="text-sm font-mono text-gray-400 w-32 shrink-0">
                                    {new Date(post.publishedAt).toLocaleDateString(undefined, {
                                        year: 'numeric',
                                        month: 'long',
                                        day: 'numeric'
                                    })}
                                </time>
                                <h2 className="text-2xl font-bold group-hover:text-orange-600 transition-colors">
                                    {post.title}
                                </h2>
                            </div>
                            <div className="md:pl-34">
                                <p className="text-gray-600 dark:text-gray-400 mt-2 line-clamp-2 md:ml-32">
                                    {post.excerpt}
                                </p>
                                <div className="flex gap-2 mt-4 md:ml-32">
                                    {post.tags.map(tag => (
                                        <span key={tag} className="text-xs bg-gray-100 dark:bg-zinc-900 border border-gray-200 dark:border-gray-800 px-2 py-1 rounded-md text-gray-500">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </article>
                    </Link>
                ))}

                {publishedPosts.length === 0 && (
                    <div className="text-center py-20 bg-gray-50 dark:bg-zinc-900/50 rounded-lg">
                        <p className="text-gray-500">No articles published yet. Check back soon!</p>
                    </div>
                )}
            </div>
        </div>
    );
}
