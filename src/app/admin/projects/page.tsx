"use client";

import React, { useState } from 'react';
import { useData } from '@/context/DataContext';
import { ProjectsTable } from '@/components/projects/ProjectsTable';
import { ProjectModal } from '@/components/projects/ProjectModal';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { RiAddLine, RiSearchLine } from 'react-icons/ri';
import { Project } from '@/lib/types';


// Helper for ID generation since uuid isn't installed
const generateId = () => Math.random().toString(36).substring(2, 9);

export default function ProjectsPage() {
    const { projects, addProject, updateProject, deleteProject } = useData();
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProject, setEditingProject] = useState<Project | undefined>(undefined);

    const filteredProjects = projects.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleAdd = () => {
        setEditingProject(undefined);
        setIsModalOpen(true);
    };

    const handleEdit = (project: Project) => {
        setEditingProject(project);
        setIsModalOpen(true);
    };

    const handleDelete = (id: string) => {
        if (confirm('Are you sure you want to delete this project?')) {
            deleteProject(id);
        }
    };

    const handleSubmit = (formData: Omit<Project, 'id' | 'createdAt'>) => {
        if (editingProject) {
            updateProject({
                ...editingProject,
                ...formData,
            });
        } else {
            addProject({
                id: generateId(),
                createdAt: new Date().toISOString(),
                ...formData,
            });
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Projects</h1>
                    <p className="text-gray-500 dark:text-gray-400">Manage your portfolio projects</p>
                </div>
                <Button onClick={handleAdd}>
                    <RiAddLine className="mr-2" /> Add Project
                </Button>
            </div>

            <div className="flex items-center gap-4 bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-100 dark:border-gray-700">
                <RiSearchLine className="text-gray-400 text-xl" />
                <input
                    type="text"
                    placeholder="Search projects..."
                    className="bg-transparent border-none focus:ring-0 flex-1 text-sm dark:text-white"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            <ProjectsTable
                projects={filteredProjects}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />

            <ProjectModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSubmit={handleSubmit}
                initialData={editingProject}
            />
        </div>
    );
}
