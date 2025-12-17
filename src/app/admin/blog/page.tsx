"use client";

import React, { useState } from 'react';
import { useData } from '@/context/DataContext';
import { BlogTable } from '@/components/blog/BlogTable';
import { BlogEditor } from '@/components/blog/BlogEditor';
import { Button } from '@/components/ui/Button';
import { RiAddLine, RiSearchLine } from 'react-icons/ri';
import { BlogPost } from '@/lib/types';

// Helper for ID generation since uuid isn't installed
const generateId = () => Math.random().toString(36).substring(2, 9);

export default function BlogPage() {
    const { blogPosts, addBlogPost, updateBlogPost, deleteBlogPost } = useData();
    const [view, setView] = useState<'list' | 'editor'>('list');
    const [searchTerm, setSearchTerm] = useState('');
    const [editingPost, setEditingPost] = useState<BlogPost | undefined>(undefined);

    const filteredPosts = blogPosts.filter(p =>
        p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleAdd = () => {
        setEditingPost(undefined);
        setView('editor');
    };

    const handleEdit = (post: BlogPost) => {
        setEditingPost(post);
        setView('editor');
    };

    const handleDelete = (id: string) => {
        if (confirm('Are you sure you want to delete this post?')) {
            deleteBlogPost(id);
        }
    };

    const handleView = (post: BlogPost) => {
        // In a real app, this would open the live preview or public page
        alert(`Previewing: ${post.title}`);
    };

    const handleSave = (postData: Omit<BlogPost, 'id' | 'views' | 'publishedAt' | 'updatedAt'>) => {
        if (editingPost) {
            updateBlogPost({
                ...editingPost,
                ...postData,
                updatedAt: new Date().toISOString(),
            });
        } else {
            const now = new Date().toISOString();
            addBlogPost({
                id: generateId(),
                views: 0,
                publishedAt: now,
                updatedAt: now,
                ...postData,
            });
        }
        setView('list');
    };

    if (view === 'editor') {
        return (
            <div className="h-[calc(100vh-8rem)]">
                <BlogEditor
                    initialPost={editingPost}
                    onSave={handleSave}
                    onCancel={() => setView('list')}
                />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Blog Posts</h1>
                    <p className="text-gray-500 dark:text-gray-400">Manage your articles and content</p>
                </div>
                <Button onClick={handleAdd}>
                    <RiAddLine className="mr-2" /> Write Article
                </Button>
            </div>

            <div className="flex items-center gap-4 bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-100 dark:border-gray-700">
                <RiSearchLine className="text-gray-400 text-xl" />
                <input
                    type="text"
                    placeholder="Search articles..."
                    className="bg-transparent border-none focus:ring-0 flex-1 text-sm dark:text-white"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            <BlogTable
                posts={filteredPosts}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onView={handleView}
            />
        </div>
    );
}
