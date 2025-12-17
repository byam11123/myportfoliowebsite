"use client";

import React, { useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    RiDashboardLine,
    RiFolderLine,
    RiArticleLine,
    RiBarChartLine,
    RiSettings4Line,
    RiPaletteLine,
    RiCloseLine
} from 'react-icons/ri';
import { useData } from '@/context/DataContext';

interface MobileMenuProps {
    isOpen: boolean;
    onClose: () => void;
}

const NavItem = ({ href, icon: Icon, children, onClick }: any) => {
    const pathname = usePathname();
    const isActive = pathname === href;

    return (
        <Link
            href={href}
            onClick={onClick}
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

export const MobileMenu = ({ isOpen, onClose }: MobileMenuProps) => {
    const { settings } = useData();

    // Close menu when route changes
    const pathname = usePathname();
    useEffect(() => {
        onClose();
    }, [pathname, onClose]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 lg:hidden">
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            />

            {/* Drawer */}
            <div className="fixed inset-y-0 left-0 w-64 bg-white dark:bg-gray-800 shadow-xl transform transition-transform duration-300 ease-in-out">
                <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
                    <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-orange-400 bg-clip-text text-transparent">
                        Portfolio
                    </h1>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">
                        <RiCloseLine className="text-2xl" />
                    </button>
                </div>

                <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
                    <NavItem href="/admin" icon={RiDashboardLine} onClick={onClose}>Dashboard</NavItem>
                    <NavItem href="/admin/projects" icon={RiFolderLine} onClick={onClose}>Projects</NavItem>
                    <NavItem href="/admin/blog" icon={RiArticleLine} onClick={onClose}>Blog Posts</NavItem>
                    <NavItem href="/admin/analytics" icon={RiBarChartLine} onClick={onClose}>Analytics</NavItem>
                    <NavItem href="/admin/themes" icon={RiPaletteLine} onClick={onClose}>Themes</NavItem>
                    <NavItem href="/admin/settings" icon={RiSettings4Line} onClick={onClose}>Settings</NavItem>
                </nav>

                {settings && (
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
                )}
            </div>
        </div>
    );
};
