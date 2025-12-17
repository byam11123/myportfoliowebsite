import React from 'react';
import { RiGithubFill, RiLinkedinFill, RiTwitterXFill, RiGlobalLine } from 'react-icons/ri';

export const Footer = () => {
    return (
        <footer className="bg-gray-50 dark:bg-black border-t border-gray-100 dark:border-gray-800 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="text-center md:text-left">
                        <h3 className="text-2xl font-bold tracking-tighter">
                            Portfolio<span className="text-orange-600">.</span>
                        </h3>
                        <p className="text-sm text-gray-500 mt-2">
                            Building digital experiences that matter.
                        </p>
                    </div>

                    <div className="flex gap-6">
                        <a href="#" className="text-gray-400 hover:text-orange-600 transition-colors text-2xl">
                            <RiGithubFill />
                        </a>
                        <a href="#" className="text-gray-400 hover:text-orange-600 transition-colors text-2xl">
                            <RiLinkedinFill />
                        </a>
                        <a href="#" className="text-gray-400 hover:text-orange-600 transition-colors text-2xl">
                            <RiTwitterXFill />
                        </a>
                        <a href="#" className="text-gray-400 hover:text-orange-600 transition-colors text-2xl">
                            <RiGlobalLine />
                        </a>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
                    <p>&copy; {new Date().getFullYear()} Byamkesh Kaiwartya. All rights reserved.</p>
                    <div className="flex gap-6 mt-4 md:mt-0">
                        <a href="#" className="hover:text-gray-900 dark:hover:text-white">Privacy Policy</a>
                        <a href="#" className="hover:text-gray-900 dark:hover:text-white">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};
