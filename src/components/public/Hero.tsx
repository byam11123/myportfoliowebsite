"use client";

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { RiArrowRightLine } from 'react-icons/ri';

export const Hero = () => {
    return (
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
            {/* Background gradients */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-500/10 rounded-full blur-3xl -z-10 animate-pulse"></div>
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-3xl -z-10 animate-pulse delay-1000"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <div className="inline-block mb-4 px-4 py-1.5 rounded-full bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-sm font-medium text-gray-600 dark:text-gray-400">
                    Available for new opportunities
                </div>

                <h1 className="text-5xl md:text-7xl lg:text-9xl font-bold tracking-tighter mb-6 bg-gradient-to-b from-black to-gray-700 dark:from-white dark:to-gray-500 bg-clip-text text-transparent">
                    Building Digital <br />
                    <span className="text-orange-600">Masterpieces</span>
                </h1>

                <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-10 leading-relaxed">
                    I'm <i className="font-bold">Byamkesh Kaiwartya</i>, a Full Stack Developer specializing in building exceptional digital experiences.
                    Currently focused on React, Next.js, and AI-driven applications.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Link href="/work">
                        <Button size="lg" className="rounded-full text-lg px-8 py-6">
                            View My Work <RiArrowRightLine className="ml-2" />
                        </Button>
                    </Link>
                    <Link href="/contact">
                        <Button variant="secondary" size="lg" className="rounded-full text-lg px-8 py-6">
                            Contact Me
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    );
};
