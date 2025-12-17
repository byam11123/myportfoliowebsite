import React from 'react';
import { Project } from '@/lib/types';
import { RiEditLine, RiDeleteBinLine, RiGithubLine, RiGlobalLine } from 'react-icons/ri';
import { Button } from '../ui/Button';

interface ProjectsTableProps {
    projects: Project[];
    onEdit: (project: Project) => void;
    onDelete: (id: string) => void;
}

export const ProjectsTable = ({ projects, onEdit, onDelete }: ProjectsTableProps) => {
    if (projects.length === 0) {
        return (
            <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-lg border border-dashed border-gray-300 dark:border-gray-700">
                <p className="text-gray-500 dark:text-gray-400">No projects found. Create one to get started.</p>
            </div>
        );
    }

    return (
        <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700">
            <table className="w-full text-left text-sm">
                <thead className="bg-gray-50 dark:bg-gray-700/50 text-gray-500 dark:text-gray-400 font-medium border-b border-gray-200 dark:border-gray-700">
                    <tr>
                        <th className="px-6 py-4">Project Name</th>
                        <th className="px-6 py-4 hidden md:table-cell">Tech Stack</th>
                        <th className="px-6 py-4 hidden lg:table-cell">Category</th>
                        <th className="px-6 py-4 hidden sm:table-cell">Links</th>
                        <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700 bg-white dark:bg-gray-800">
                    {projects.map((project) => (
                        <tr key={project.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                            <td className="px-6 py-4">
                                <div>
                                    <div className="font-semibold text-gray-900 dark:text-white">{project.name}</div>
                                    <div className="text-xs text-gray-500 truncate max-w-[200px]">{project.description}</div>
                                </div>
                            </td>
                            <td className="px-6 py-4 hidden md:table-cell">
                                <div className="flex flex-wrap gap-1">
                                    {project.techStack.slice(0, 3).map((tech) => (
                                        <span key={tech} className="px-2 py-0.5 rounded-full text-xs bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300">
                                            {tech}
                                        </span>
                                    ))}
                                    {project.techStack.length > 3 && (
                                        <span className="px-2 py-0.5 rounded-full text-xs bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300">
                                            +{project.techStack.length - 3}
                                        </span>
                                    )}
                                </div>
                            </td>
                            <td className="px-6 py-4 hidden lg:table-cell">
                                <span className="px-2 py-1 rounded-md text-xs font-medium bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">
                                    {project.category}
                                </span>
                            </td>
                            <td className="px-6 py-4 hidden sm:table-cell">
                                <div className="flex gap-2 text-xl text-gray-400">
                                    {project.githubUrl && (
                                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:text-gray-900 dark:hover:text-white transition-colors">
                                            <RiGithubLine />
                                        </a>
                                    )}
                                    {project.liveUrl && (
                                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="hover:text-blue-500 transition-colors">
                                            <RiGlobalLine />
                                        </a>
                                    )}
                                </div>
                            </td>
                            <td className="px-6 py-4 text-right">
                                <div className="flex justify-end gap-2">
                                    <Button variant="ghost" size="sm" onClick={() => onEdit(project)} className="text-gray-500 hover:text-blue-600">
                                        <RiEditLine className="text-lg" />
                                    </Button>
                                    <Button variant="ghost" size="sm" onClick={() => onDelete(project.id)} className="text-gray-500 hover:text-red-600">
                                        <RiDeleteBinLine className="text-lg" />
                                    </Button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};
