"use client";

import React from 'react';
import { useData } from '@/context/DataContext';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { ActivityFeed } from '@/components/dashboard/ActivityFeed';
import { Button } from '@/components/ui/Button';
import { RiFolderLine, RiArticleLine, RiEyeLine, RiUserLine, RiAddLine } from 'react-icons/ri';
import Link from 'next/link';
import { clsx } from 'clsx';
import { useTheme } from '@/context/ThemeContext';

export default function DashboardPage() {
    const { projects, blogPosts, analytics } = useData();
    const { theme } = useTheme();

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard Overview</h1>
                    <p className="text-gray-500 dark:text-gray-400">Welcome back! Here's what's happening today.</p>
                </div>
                <div className="flex gap-3">
                    <Link href="/admin/projects">
                        <Button size="sm">
                            <RiAddLine className="mr-2" /> New Project
                        </Button>
                    </Link>
                    <Link href="/admin/blog">
                        <Button variant="secondary" size="sm">
                            <RiAddLine className="mr-2" /> New Post
                        </Button>
                    </Link>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatsCard
                    title="Total Projects"
                    value={projects.length}
                    icon={RiFolderLine}
                    color="bg-blue-500"
                    trend={{ value: 12, isPositive: true }}
                />
                <StatsCard
                    title="Blog Posts"
                    value={blogPosts.length}
                    icon={RiArticleLine}
                    color="bg-green-500"
                    trend={{ value: 5, isPositive: true }}
                />
                <StatsCard
                    title="Total Views"
                    value={analytics.visitors.toLocaleString()}
                    icon={RiEyeLine}
                    color="bg-purple-500"
                    trend={{ value: 8, isPositive: true }}
                />
                <StatsCard
                    title="Subscribers"
                    value="1,250"
                    icon={RiUserLine}
                    color="bg-orange-500"
                    trend={{ value: 2.5, isPositive: true }}
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <div className={clsx(
                        "rounded-xl border p-6",
                        theme === 'glassmorphism'
                            ? "glass-card"
                            : "bg-white dark:bg-gray-800 border-gray-100 dark:border-gray-700 shadow-sm"
                    )}>
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-lg font-bold text-gray-900 dark:text-white">Performance Overview</h2>
                            <select className="bg-gray-50 dark:bg-gray-700 border-0 rounded-md text-sm px-3 py-1">
                                <option>Last 7 days</option>
                                <option>Last 30 days</option>
                                <option>Last year</option>
                            </select>
                        </div>

                        <div className="h-64 flex items-center justify-center text-gray-400 bg-gray-50 dark:bg-gray-900/50 rounded-lg border-2 border-dashed border-gray-200 dark:border-gray-700">
                            <p>Chart Placeholder (Recharts)</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-gradient-to-br from-orange-500 to-pink-500 rounded-xl p-6 text-white text-center">
                            <h3 className="text-lg font-bold">Pro Tip</h3>
                            <p className="mt-2 text-white/90 text-sm">Update your blog regularly to increase engagement and SEO ranking.</p>
                            <Button variant="ghost" className="mt-4 bg-white/20 hover:bg-white/30 text-white border-0">
                                Write Article
                            </Button>
                        </div>
                        <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl p-6 text-white text-center">
                            <h3 className="text-lg font-bold">System Status</h3>
                            <div className="flex items-center justify-center gap-2 mt-2">
                                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                                <p className="text-white/90 text-sm">All systems operational</p>
                            </div>
                            <div className="mt-4 grid grid-cols-3 gap-2 text-xs text-white/80">
                                <div>
                                    <div className="font-bold text-white">98%</div>
                                    <div>Uptime</div>
                                </div>
                                <div>
                                    <div className="font-bold text-white">45ms</div>
                                    <div>Latency</div>
                                </div>
                                <div>
                                    <div className="font-bold text-white">0</div>
                                    <div>Errors</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    <ActivityFeed />
                </div>
            </div>
        </div>
    );
}
