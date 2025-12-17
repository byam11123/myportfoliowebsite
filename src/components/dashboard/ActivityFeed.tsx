import React from 'react';
import { Card } from '../ui/Card';
import { RiGitCommitLine, RiPencilLine, RiUserAddLine } from 'react-icons/ri';

const activities = [
    {
        id: 1,
        type: 'project',
        content: 'Updated project "AI Invoice Extraction"',
        time: '2 hours ago',
        icon: RiGitCommitLine,
        color: 'text-blue-500 bg-blue-100 dark:bg-blue-900/30',
    },
    {
        id: 2,
        type: 'blog',
        content: 'Published new post "Building with Next.js"',
        time: '5 hours ago',
        icon: RiPencilLine,
        color: 'text-green-500 bg-green-100 dark:bg-green-900/30',
    },
    {
        id: 3,
        type: 'subscriber',
        content: 'New subscriber joined the newsletter',
        time: '1 day ago',
        icon: RiUserAddLine,
        color: 'text-purple-500 bg-purple-100 dark:bg-purple-900/30',
    },
    {
        id: 4,
        type: 'project',
        content: 'Added new project "ERP Management System"',
        time: '2 days ago',
        icon: RiGitCommitLine,
        color: 'text-blue-500 bg-blue-100 dark:bg-blue-900/30',
    },
];

export const ActivityFeed = () => {
    return (
        <Card title="Recent Activity">
            <div className="space-y-6">
                {activities.map((activity) => (
                    <div key={activity.id} className="flex gap-4">
                        <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${activity.color}`}>
                            <activity.icon className="text-lg" />
                        </div>
                        <div className="flex-1">
                            <p className="text-sm font-medium text-gray-900 dark:text-white">
                                {activity.content}
                            </p>
                            <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                        </div>
                    </div>
                ))}
            </div>
        </Card>
    );
};
