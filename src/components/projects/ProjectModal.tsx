import React, { useState, useEffect } from 'react';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Project } from '@/lib/types';

interface ProjectModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (project: Omit<Project, 'id' | 'createdAt'>) => void;
    initialData?: Project;
}

const CATEGORIES: Project['category'][] = ['Web', 'Mobile', 'AI', 'Other'];

export const ProjectModal = ({ isOpen, onClose, onSubmit, initialData }: ProjectModalProps) => {
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        techStack: '',
        githubUrl: '',
        liveUrl: '',
        category: 'Web' as Project['category'],
    });

    useEffect(() => {
        if (initialData) {
            setFormData({
                name: initialData.name,
                description: initialData.description,
                techStack: initialData.techStack.join(', '),
                githubUrl: initialData.githubUrl,
                liveUrl: initialData.liveUrl,
                category: initialData.category,
            });
        } else {
            setFormData({
                name: '',
                description: '',
                techStack: '',
                githubUrl: '',
                liveUrl: '',
                category: 'Web',
            });
        }
    }, [initialData, isOpen]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit({
            name: formData.name,
            description: formData.description,
            techStack: formData.techStack.split(',').map(s => s.trim()).filter(Boolean),
            githubUrl: formData.githubUrl,
            liveUrl: formData.liveUrl,
            category: formData.category,
        });
        onClose();
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={initialData ? 'Edit Project' : 'New Project'}
            footer={
                <div className="flex justify-end gap-3">
                    <Button variant="ghost" onClick={onClose}>Cancel</Button>
                    <Button onClick={handleSubmit}>Save Project</Button>
                </div>
            }
        >
            <form id="project-form" onSubmit={handleSubmit} className="space-y-4">
                <Input
                    label="Project Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g., AI Invoice Extractor"
                    required
                />

                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Description</label>
                    <textarea
                        className="flex w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100 min-h-[100px]"
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        placeholder="Describe your project..."
                        required
                    />
                </div>

                <Input
                    label="Tech Stack (comma separated)"
                    value={formData.techStack}
                    onChange={(e) => setFormData({ ...formData, techStack: e.target.value })}
                    placeholder="React, generic-ui, TypeScript"
                />

                <div className="grid grid-cols-2 gap-4">
                    <Input
                        label="GitHub URL"
                        value={formData.githubUrl}
                        onChange={(e) => setFormData({ ...formData, githubUrl: e.target.value })}
                        placeholder="https://github.com/..."
                    />
                    <Input
                        label="Live Demo URL"
                        value={formData.liveUrl}
                        onChange={(e) => setFormData({ ...formData, liveUrl: e.target.value })}
                        placeholder="https://..."
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Category</label>
                    <select
                        className="flex w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                    >
                        {CATEGORIES.map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>
                </div>
            </form>
        </Modal>
    );
};
