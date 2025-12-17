"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { RiMailSendLine, RiLinkedinBoxFill, RiTwitterXFill, RiGithubFill } from 'react-icons/ri';

export default function ContactPage() {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
        // In a real app, send data to API
    };

    return (
        <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                <div>
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8">
                        Let's start a <br />
                        <span className="text-orange-600">Conversation.</span>
                    </h1>
                    <p className="text-lg text-gray-600 dark:text-gray-400 mb-12 leading-relaxed">
                        Interested in working together? I'm always open to discussing product design work or partnership opportunities.
                    </p>

                    <div className="space-y-8">
                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-orange-100 dark:bg-orange-900/20 rounded-lg text-orange-600">
                                <RiMailSendLine className="text-2xl" />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 dark:text-white mb-1">Email Me</h3>
                                <a href="mailto:hello@example.com" className="text-gray-600 dark:text-gray-400 hover:text-orange-600">hello@example.com</a>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 mt-8">
                            <a href="#" className="p-3 rounded-full border border-gray-200 dark:border-gray-800 hover:border-orange-600 hover:text-orange-600 transition-colors">
                                <RiLinkedinBoxFill className="text-xl" />
                            </a>
                            <a href="#" className="p-3 rounded-full border border-gray-200 dark:border-gray-800 hover:border-orange-600 hover:text-orange-600 transition-colors">
                                <RiTwitterXFill className="text-xl" />
                            </a>
                            <a href="#" className="p-3 rounded-full border border-gray-200 dark:border-gray-800 hover:border-orange-600 hover:text-orange-600 transition-colors">
                                <RiGithubFill className="text-xl" />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="bg-gray-50 dark:bg-zinc-900/50 p-8 md:p-12 rounded-2xl border border-gray-100 dark:border-gray-800">
                    {submitted ? (
                        <div className="h-full flex flex-col items-center justify-center text-center">
                            <div className="w-16 h-16 bg-green-100 dark:bg-green-900/20 text-green-600 rounded-full flex items-center justify-center mb-6">
                                <RiMailSendLine className="text-3xl" />
                            </div>
                            <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
                            <p className="text-gray-500">Thanks for reaching out. I'll get back to you shortly.</p>
                            <Button variant="ghost" className="mt-6" onClick={() => setSubmitted(false)}>Send another</Button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <Input label="Name" placeholder="John Doe" required />
                                <Input label="Email" type="email" placeholder="john@example.com" required />
                            </div>
                            <Input label="Subject" placeholder="Project Inquiry" required />

                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Message</label>
                                <textarea
                                    className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100 min-h-[150px]"
                                    placeholder="Tell me about your project..."
                                    required
                                ></textarea>
                            </div>

                            <Button className="w-full py-6 text-lg">
                                Send Message
                            </Button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
}
