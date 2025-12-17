import React, { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { BlogPost } from '@/lib/types';
import { RiSaveLine, RiArrowLeftLine } from 'react-icons/ri';

interface BlogEditorProps {
    initialPost?: BlogPost;
    onSave: (post: Omit<BlogPost, 'id' | 'views' | 'publishedAt' | 'updatedAt'>) => void;
    onCancel: () => void;
}

export const BlogEditor = ({ initialPost, onSave, onCancel }: BlogEditorProps) => {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [excerpt, setExcerpt] = useState('');
    const [tags, setTags] = useState('');
    const [published, setPublished] = useState(false);
    const [activeTab, setActiveTab] = useState<'write' | 'preview'>('write');

    useEffect(() => {
        if (initialPost) {
            setTitle(initialPost.title);
            setContent(initialPost.content);
            setExcerpt(initialPost.excerpt);
            setTags(initialPost.tags.join(', '));
            setPublished(initialPost.published);
        }
    }, [initialPost]);

    const handleSave = () => {
        onSave({
            title,
            content,
            excerpt,
            tags: tags.split(',').map(t => t.trim()).filter(Boolean),
            published,
        });
    };

    return (
        <div className="flex flex-col h-full bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700 gap-4">
                <div className="flex items-center gap-4 w-full sm:w-auto">
                    <Button variant="ghost" onClick={onCancel} className="text-gray-500">
                        <RiArrowLeftLine className="mr-2" /> Back
                    </Button>
                    <div className="h-6 w-px bg-gray-200 dark:bg-gray-700 hidden sm:block"></div>
                    <div className="flex bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
                        <button
                            onClick={() => setActiveTab('write')}
                            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${activeTab === 'write'
                                    ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm'
                                    : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                                }`}
                        >
                            Write
                        </button>
                        <button
                            onClick={() => setActiveTab('preview')}
                            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${activeTab === 'preview'
                                    ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm'
                                    : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                                }`}
                        >
                            Preview
                        </button>
                    </div>
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                    <label className="flex items-center gap-2 cursor-pointer">
                        <input
                            type="checkbox"
                            checked={published}
                            onChange={(e) => setPublished(e.target.checked)}
                            className="rounded border-gray-300 text-orange-600 focus:ring-orange-500 h-4 w-4"
                        />
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Publish</span>
                    </label>
                    <Button onClick={handleSave}>
                        <RiSaveLine className="mr-2" /> Save
                    </Button>
                </div>
            </div>

            {/* Inputs */}
            <div className="p-6 space-y-6 overflow-y-auto flex-1">
                <Input
                    className="text-lg font-bold"
                    placeholder="Post Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <Input
                    placeholder="Short Excerpt"
                    value={excerpt}
                    onChange={(e) => setExcerpt(e.target.value)}
                />

                <Input
                    placeholder="Tags (comma separated)"
                    value={tags}
                    onChange={(e) => setTags(e.target.value)}
                />

                <div className="flex-1 min-h-[400px]">
                    {activeTab === 'write' ? (
                        <textarea
                            className="w-full h-full min-h-[400px] p-4 rounded-lg resize-none border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500 dark:text-gray-100 font-mono text-sm leading-relaxed"
                            placeholder="# Write your markdown content here..."
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                        />
                    ) : (
                        <div className="w-full h-full min-h-[400px] p-8 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 prose dark:prose-invert max-w-none">
                            <ReactMarkdown>{content}</ReactMarkdown>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
