"use client";

import { useTheme } from '@/context/ThemeContext';
import { usePathname } from 'next/navigation';
import { RiSunLine, RiMoonLine, RiMenu4Line } from 'react-icons/ri';
import { Button } from '../ui/Button';

export const Header = ({ onMenuClick }: { onMenuClick: () => void }) => {
    const { mode, toggleMode } = useTheme();
    const pathname = usePathname();

    const getTitle = () => {
        if (pathname === '/') return 'Dashboard';
        return pathname.substring(1).charAt(0).toUpperCase() + pathname.substring(2);
    };

    return (
        <header className="sticky top-0 z-40 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between">
            <div className="flex items-center gap-4">
                <button
                    onClick={onMenuClick}
                    className="lg:hidden p-2 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                    <RiMenu4Line className="text-xl" />
                </button>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white lg:hidden">
                    {getTitle()}
                </h2>
            </div>

            <div className="flex items-center gap-4">
                <button
                    onClick={toggleMode}
                    className="p-2 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                    aria-label="Toggle Theme"
                >
                    {mode === 'dark' ? <RiSunLine className="text-xl" /> : <RiMoonLine className="text-xl" />}
                </button>
            </div>
        </header>
    );
};
