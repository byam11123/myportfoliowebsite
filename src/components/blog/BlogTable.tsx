import React from 'react';
import { BlogPost } from '@/lib/types';
import { RiEditLine, RiDeleteBinLine, RiEyeLine } from 'react-icons/ri';
import { Button } from '../ui/Button';

interface BlogTableProps {
    posts: BlogPost[];
    onEdit: (post: BlogPost) => void;
    onDelete: (id: string) => void;
    onView: (post: BlogPost) => void;
}

export const BlogTable = ({ posts, onEdit, onDelete, onView }: BlogTableProps) => {
    if (posts.length === 0) {
        return (
            <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-lg border border-dashed border-gray-300 dark:border-gray-700">
                <p className="text-gray-500 dark:text-gray-400">No blog posts found. Write your first article!</p>
            </div>
        );
    }

    return (
        <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700">
            <table className="w-full text-left text-sm">
                <thead className="bg-gray-50 dark:bg-gray-700/50 text-gray-500 dark:text-gray-400 font-medium border-b border-gray-200 dark:border-gray-700">
                    <tr>
                        <th className="px-6 py-4">Title</th>
                        <th className="px-6 py-4 hidden md:table-cell">Status</th>
                        <th className="px-6 py-4 hidden lg:table-cell">Tags</th>
                        <th className="px-6 py-4 hidden sm:table-cell">Views</th>
                        <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700 bg-white dark:bg-gray-800">
                    {posts.map((post) => (
                        <tr key={post.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                            <td className="px-6 py-4">
                                <div className="font-semibold text-gray-900 dark:text-white truncate max-w-[300px]">{post.title}</div>
                                <div className="text-xs text-gray-500 mt-1">{new Date(post.publishedAt).toLocaleDateString()}</div>
                            </td>
                            <td className="px-6 py-4 hidden md:table-cell">
                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${post.published
                                        ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300'
                                        : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300'
                                    }`}>
                                    {post.published ? 'Published' : 'Draft'}
                                </span>
                            </td>
                            <td className="px-6 py-4 hidden lg:table-cell">
                                <div className="flex flex-wrap gap-1">
                                    {post.tags.slice(0, 2).map((tag) => (
                                        <span key={tag} className="px-2 py-0.5 rounded-md text-xs bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300">
                                            {tag}
                                        </span>
                                    ))}
                                    {post.tags.length > 2 && (
                                        <span className="text-xs text-gray-500 ml-1">+{post.tags.length - 2}</span>
                                    )}
                                </div>
                            </td>
                            <td className="px-6 py-4 hidden sm:table-cell text-gray-500">
                                {post.views.toLocaleString()}
                            </td>
                            <td className="px-6 py-4 text-right">
                                <div className="flex justify-end gap-2">
                                    <Button variant="ghost" size="sm" onClick={() => onView(post)} className="text-gray-500 hover:text-blue-600">
                                        <RiEyeLine className="text-lg" />
                                    </Button>
                                    <Button variant="ghost" size="sm" onClick={() => onEdit(post)} className="text-gray-500 hover:text-blue-600">
                                        <RiEditLine className="text-lg" />
                                    </Button>
                                    <Button variant="ghost" size="sm" onClick={() => onDelete(post.id)} className="text-gray-500 hover:text-red-600">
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
