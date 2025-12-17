"use client";

import React from 'react';
import { useTheme } from '@/context/ThemeContext';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ThemeType } from '@/lib/types';
import { RiCheckLine, RiPaletteLine } from 'react-icons/ri';
import { clsx } from 'clsx';

const themes: { id: ThemeType; name: string; description: string; colors: string[] }[] = [
    {
        id: 'minimal',
        name: 'Minimal',
        description: 'Clean, distraction-free design with plenty of whitespace.',
        colors: ['bg-white', 'bg-gray-50', 'bg-gray-900'],
    },
    {
        id: 'bold',
        name: 'Bold',
        description: 'High contrast with strong typography and accents.',
        colors: ['bg-black', 'bg-white', 'bg-orange-600'],
    },
    {
        id: 'glassmorphism',
        name: 'Glassmorphism',
        description: 'Modern frosted glass effects with blurred backgrounds.',
        colors: ['bg-white/30', 'bg-gray-900', 'bg-blue-500'],
    },
];

export default function ThemesPage() {
    const { theme, setTheme } = useTheme();

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Theme Customization</h1>
                <p className="text-gray-500 dark:text-gray-400">Choose the look and feel of your dashboard</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {themes.map((t) => (
                    <Card
                        key={t.id}
                        className={clsx(
                            "cursor-pointer transition-all hover:ring-2 hover:ring-orange-500",
                            theme === t.id ? "ring-2 ring-orange-500 shadow-md" : ""
                        )}
                    >
                        <div onClick={() => setTheme(t.id)}>
                            <div className="h-32 rounded-lg bg-gray-100 dark:bg-gray-700/50 mb-4 p-4 relative overflow-hidden">
                                {/* Theme Preview Mockup */}
                                <div className={clsx(
                                    "absolute inset-x-4 top-4 bottom-0 rounded-t-lg shadow-sm p-3",
                                    t.id === 'minimal' && "bg-white border border-gray-200",
                                    t.id === 'bold' && "bg-gray-900 border border-gray-800",
                                    t.id === 'glassmorphism' && "bg-white/40 backdrop-blur-md border border-white/20"
                                )}>
                                    <div className="flex gap-2 mb-2">
                                        <div className="w-2 h-2 rounded-full bg-red-400"></div>
                                        <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
                                        <div className="w-2 h-2 rounded-full bg-green-400"></div>
                                    </div>
                                    <div className="space-y-2">
                                        <div className="h-2 w-3/4 bg-gray-200 dark:bg-gray-600 rounded"></div>
                                        <div className="h-2 w-1/2 bg-gray-200 dark:bg-gray-600 rounded"></div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
                                        {t.name}
                                        {theme === t.id && <RiCheckLine className="text-green-500" />}
                                    </h3>
                                    <p className="text-sm text-gray-500 mt-1">{t.description}</p>
                                </div>
                            </div>

                            <div className="mt-4 flex gap-2">
                                {t.colors.map((color, i) => (
                                    <div key={i} className={`w-6 h-6 rounded-full border border-gray-200 dark:border-gray-600 ${color}`}></div>
                                ))}
                            </div>

                            <div className="mt-6">
                                <Button
                                    className="w-full"
                                    variant={theme === t.id ? 'primary' : 'secondary'}
                                    disabled={theme === t.id}
                                >
                                    {theme === t.id ? 'Active Theme' : 'Apply Theme'}
                                </Button>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>

            <div className="bg-blue-50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-200 p-4 rounded-md border border-blue-100 dark:border-blue-800 flex items-start gap-3">
                <RiPaletteLine className="text-xl flex-shrink-0 mt-0.5" />
                <div>
                    <h4 className="font-bold">Did you know?</h4>
                    <p className="text-sm mt-1">Theme preferences are saved automatically and will persist across sessions. Your visitors will also see the theme you've selected as the default.</p>
                </div>
            </div>
        </div>
    );
}
