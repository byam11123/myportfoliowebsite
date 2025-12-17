"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useData } from '@/context/DataContext';
import {
    RiDashboardLine,
    RiFolderLine,
    RiArticleLine,
    RiBarChartLine,
    RiSettings4Line,
    RiPaletteLine
} from 'react-icons/ri';

const NavItem = ({ href, icon: Icon, children }: { href: string; icon: any; children: React.ReactNode }) => {
    const pathname = usePathname();
    const isActive = pathname === href;

    return (
        <Link
            href={href}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive
                ? 'bg-orange-600 text-white'
                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white'
                }`}
        >
            <Icon className="text-xl" />
            <span className="font-medium">{children}</span>
        </Link>
    );
};

export const Sidebar = () => {
    const { settings } = useData();

    return (
        <aside className="hidden lg:flex flex-col w-64 h-screen fixed left-0 top-0 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 z-50">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-orange-400 bg-clip-text text-transparent">
                    Portfolio
                </h1>
                <p className="text-xs text-gray-500 mt-1">Admin Dashboard</p>
            </div>

            <nav className="flex-1 p-4 space-y-1">
                <NavItem href="/admin" icon={RiDashboardLine}>Dashboard</NavItem>
                <NavItem href="/admin/projects" icon={RiFolderLine}>Projects</NavItem>
                <NavItem href="/admin/blog" icon={RiArticleLine}>Blog Posts</NavItem>
                <NavItem href="/admin/analytics" icon={RiBarChartLine}>Analytics</NavItem>
                <NavItem href="/admin/themes" icon={RiPaletteLine}>Themes</NavItem>
                <NavItem href="/admin/settings" icon={RiSettings4Line}>Settings</NavItem>
            </nav>

            <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-3 px-4 py-2">
                    <div className="w-8 h-8 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center font-bold">
                        {settings.profile.name[0]}
                    </div>
                    <div className="overflow-hidden">
                        <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                            {settings.profile.name}
                        </p>
                        <p className="text-xs text-gray-500 truncate">
                            {settings.profile.email}
                        </p>
                    </div>
                </div>
            </div>
        </aside>
    );
};
