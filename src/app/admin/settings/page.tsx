"use client";

import React, { useState } from 'react';
import { useData } from '@/context/DataContext';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { RiUserLine, RiLinksLine, RiNotification3Line, RiSaveLine } from 'react-icons/ri';

export default function SettingsPage() {
    const { settings, updateSettings } = useData();
    const [formData, setFormData] = useState(settings);
    const [activeTab, setActiveTab] = useState<'profile' | 'social' | 'notifications'>('profile');

    const handleSave = () => {
        updateSettings(formData);
        alert('Settings saved successfully!');
    };

    if (!formData) return null;

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Settings</h1>
                <p className="text-gray-500 dark:text-gray-400">Manage your account and preferences</p>
            </div>

            <div className="flex flex-col md:flex-row gap-6">
                <div className="w-full md:w-64 flex-shrink-0">
                    <Card className="p-2">
                        <nav className="space-y-1">
                            <button
                                onClick={() => setActiveTab('profile')}
                                className={`w-full flex items-center gap-3 px-4 py-2 text-sm font-medium rounded-md transition-colors ${activeTab === 'profile'
                                        ? 'bg-orange-50 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400'
                                        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
                                    }`}
                            >
                                <RiUserLine className="text-lg" />
                                Profile
                            </button>
                            <button
                                onClick={() => setActiveTab('social')}
                                className={`w-full flex items-center gap-3 px-4 py-2 text-sm font-medium rounded-md transition-colors ${activeTab === 'social'
                                        ? 'bg-orange-50 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400'
                                        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
                                    }`}
                            >
                                <RiLinksLine className="text-lg" />
                                Social Links
                            </button>
                            <button
                                onClick={() => setActiveTab('notifications')}
                                className={`w-full flex items-center gap-3 px-4 py-2 text-sm font-medium rounded-md transition-colors ${activeTab === 'notifications'
                                        ? 'bg-orange-50 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400'
                                        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
                                    }`}
                            >
                                <RiNotification3Line className="text-lg" />
                                Preferences
                            </button>
                        </nav>
                    </Card>
                </div>

                <div className="flex-1">
                    <Card>
                        {activeTab === 'profile' && (
                            <div className="space-y-6">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white border-b border-gray-100 dark:border-gray-700 pb-4">
                                    Profile Information
                                </h3>
                                <div className="grid grid-cols-1 gap-6">
                                    <Input
                                        label="Full Name"
                                        value={formData.profile.name}
                                        onChange={(e) => setFormData({
                                            ...formData,
                                            profile: { ...formData.profile, name: e.target.value }
                                        })}
                                    />
                                    <Input
                                        label="Email Address"
                                        type="email"
                                        value={formData.profile.email}
                                        onChange={(e) => setFormData({
                                            ...formData,
                                            profile: { ...formData.profile, email: e.target.value }
                                        })}
                                    />
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                            Bio
                                        </label>
                                        <textarea
                                            className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100 min-h-[100px]"
                                            value={formData.profile.bio}
                                            onChange={(e) => setFormData({
                                                ...formData,
                                                profile: { ...formData.profile, bio: e.target.value }
                                            })}
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'social' && (
                            <div className="space-y-6">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white border-b border-gray-100 dark:border-gray-700 pb-4">
                                    Social Links
                                </h3>
                                <div className="grid grid-cols-1 gap-6">
                                    <Input
                                        label="GitHub URL"
                                        value={formData.socialLinks.github}
                                        onChange={(e) => setFormData({
                                            ...formData,
                                            socialLinks: { ...formData.socialLinks, github: e.target.value }
                                        })}
                                    />
                                    <Input
                                        label="LinkedIn URL"
                                        value={formData.socialLinks.linkedin}
                                        onChange={(e) => setFormData({
                                            ...formData,
                                            socialLinks: { ...formData.socialLinks, linkedin: e.target.value }
                                        })}
                                    />
                                    <Input
                                        label="Twitter / X URL"
                                        value={formData.socialLinks.twitter}
                                        onChange={(e) => setFormData({
                                            ...formData,
                                            socialLinks: { ...formData.socialLinks, twitter: e.target.value }
                                        })}
                                    />
                                    <Input
                                        label="Personal Website"
                                        value={formData.socialLinks.website}
                                        onChange={(e) => setFormData({
                                            ...formData,
                                            socialLinks: { ...formData.socialLinks, website: e.target.value }
                                        })}
                                    />
                                </div>
                            </div>
                        )}

                        {activeTab === 'notifications' && (
                            <div className="space-y-6">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white border-b border-gray-100 dark:border-gray-700 pb-4">
                                    Preferences
                                </h3>
                                <div>
                                    <label className="flex items-center gap-3">
                                        <input
                                            type="checkbox"
                                            checked={formData.preferences.emailNotifications}
                                            onChange={(e) => setFormData({
                                                ...formData,
                                                preferences: { ...formData.preferences, emailNotifications: e.target.checked }
                                            })}
                                            className="h-4 w-4 rounded border-gray-300 text-orange-600 focus:ring-orange-500"
                                        />
                                        <span className="text-sm text-gray-700 dark:text-gray-300">
                                            Receive email notifications for newsletter signups
                                        </span>
                                    </label>
                                </div>
                            </div>
                        )}

                        <div className="mt-8 pt-6 border-t border-gray-100 dark:border-gray-700 flex justify-end">
                            <Button onClick={handleSave}>
                                <RiSaveLine className="mr-2" /> Save Changes
                            </Button>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}
