"use client";

import React from 'react';
import { useData } from '@/context/DataContext';
import { Card } from '@/components/ui/Card';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { VisitorChart } from '@/components/analytics/VisitorChart';
import { RiEyeLine, RiUserLine, RiTimeLine, RiArrowRightUpLine } from 'react-icons/ri';

export default function AnalyticsPage() {
    const { analytics } = useData();

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Analytics</h1>
                    <p className="text-gray-500 dark:text-gray-400">Track your portfolio performance</p>
                </div>
                <select className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-md text-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500">
                    <option>Last 7 days</option>
                    <option>Last 30 days</option>
                    <option>Last 90 days</option>
                </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatsCard
                    title="Unique Visitors"
                    value={analytics.visitors.toLocaleString()}
                    icon={RiUserLine}
                    color="bg-blue-500"
                    trend={{ value: 12.5, isPositive: true }}
                />
                <StatsCard
                    title="Page Views"
                    value={analytics.pageViews.toLocaleString()}
                    icon={RiEyeLine}
                    color="bg-green-500"
                    trend={{ value: 8.2, isPositive: true }}
                />
                <StatsCard
                    title="Bounce Rate"
                    value={`${analytics.bounceRate}%`}
                    icon={RiArrowRightUpLine}
                    color="bg-red-500"
                    trend={{ value: 2.1, isPositive: false }}
                />
                <StatsCard
                    title="Avg. Session"
                    value={analytics.avgSessionDuration}
                    icon={RiTimeLine}
                    color="bg-purple-500"
                    trend={{ value: 5.4, isPositive: true }}
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <Card title="Visitor Growth">
                        <VisitorChart data={analytics.visitorTrend} />
                    </Card>
                </div>

                <div className="space-y-6">
                    <Card title="Top Pages">
                        <div className="space-y-4">
                            {analytics.topPages.map((page, index) => (
                                <div key={index} className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-gray-900 dark:text-white truncate max-w-[150px]">
                                            {page.path}
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <span className="text-sm text-gray-600 dark:text-gray-400">
                                            {page.views.toLocaleString()} views
                                        </span>
                                        <div className="w-20 bg-gray-100 dark:bg-gray-700 rounded-full h-1.5 overflow-hidden">
                                            <div
                                                className="bg-orange-500 h-1.5 rounded-full"
                                                style={{ width: `${(page.views / analytics.topPages[0].views) * 100}%` }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="mt-6 pt-6 border-t border-gray-100 dark:border-gray-700 text-center">
                            <button className="text-sm text-orange-600 font-medium hover:text-orange-700">
                                View All Pages
                            </button>
                        </div>
                    </Card>

                    <Card title="Traffic Sources">
                        <div className="space-y-4">
                            <div className="flex justify-between items-center text-sm">
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                                    <span className="text-gray-600 dark:text-gray-400">Direct</span>
                                </div>
                                <span className="font-medium">45%</span>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                    <span className="text-gray-600 dark:text-gray-400">Google</span>
                                </div>
                                <span className="font-medium">32%</span>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full bg-purple-500"></div>
                                    <span className="text-gray-600 dark:text-gray-400">LinkedIn</span>
                                </div>
                                <span className="font-medium">15%</span>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                    <span className="text-gray-600 dark:text-gray-400">Twitter/X</span>
                                </div>
                                <span className="font-medium">8%</span>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}
