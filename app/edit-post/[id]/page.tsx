/**
 * Edit Post Page
 * Full-featured markdown editor with live preview for editing existing posts
 */

'use client';

import React, { useState, useCallback, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import { z } from 'zod';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import Navbar from '@/components/layout/Navbar';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/lib/context/AuthContext';
import { PostService } from '@/lib/api/services/post.service';
import apiClient from '@/lib/api/client';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import { API_CONFIG } from '@/config/env';
import type { PostType } from '@/lib/types/post.types';

// Dynamic import to avoid SSR issues
const MDEditor = dynamic(() => import('@uiw/react-md-editor').then((mod) => mod.default), {
  ssr: false,
});

interface EditPostFormData {
  title: string;
  content: string;
  type: PostType;
  tags: string[];
}

const postSchema = z.object({
  title: z.string().min(10, 'Title must be at least 10 characters').max(200),
  content: z.string().min(20, 'Content must be at least 20 characters'),
  type: z.enum([
    'QUESTION',
    'PROBLEM',
    'IDEA',
    'TUTORIAL',
    'DISCUSSION',
    'SHOWCASE',
    'ANNOUNCEMENT',
  ]),
  tags: z.array(z.string()).max(5, 'Maximum 5 tags allowed'),
});

export default function EditPostPage() {
  const params = useParams();
  const router = useRouter();
  const { user, isAuthenticated, isLoading: isAuthLoading } = useAuth();
  const postId = params.id as string;

  const [formData, setFormData] = useState<EditPostFormData>({
    title: '',
    content: '',
    type: 'QUESTION' as PostType,
    tags: [],
  });
  const [tagInput, setTagInput] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Redirect if not authenticated (but only after auth is initialized)
  useEffect(() => {
    if (!isAuthLoading && !isAuthenticated) {
      console.log('⚠️ Not authenticated - redirecting to login');
      router.push('/login');
    }
  }, [isAuthLoading, isAuthenticated, router]);

  // Load post data
  useEffect(() => {
    const loadPost = async () => {
      try {
        setIsLoading(true);
        const post = await PostService.getPostById(postId);

        // Check if user is the author
        if (user && post.authorId !== user.id) {
          alert('You are not authorized to edit this post');
          router.push('/');
          return;
        }

        setFormData({
          title: post.title,
          content: post.content,
          type: post.type,
          tags: post.tags?.map((pt) => pt.tag.name) || [],
        });
      } catch (error: any) {
        console.error('Failed to load post:', error);
        alert(error.message || 'Failed to load post');
        router.push('/');
      } finally {
        setIsLoading(false);
      }
    };

    if (postId) {
      loadPost();
    }
  }, [postId, router, user]);

  const handleAddTag = () => {
    if (tagInput.trim() && formData.tags.length < 5 && !formData.tags.includes(tagInput.trim())) {
      setFormData({ ...formData, tags: [...formData.tags, tagInput.trim()] });
      setTagInput('');
    }
  };

  const handleRemoveTag = (tag: string) => {
    setFormData({ ...formData, tags: formData.tags.filter((t) => t !== tag) });
  };

  // Image upload handler
  const handleImageUpload = useCallback(async (file: File): Promise<string> => {
    setIsUploading(true);
    try {
      const formDataUpload = new FormData();
      formDataUpload.append('file', file);

      const response = await apiClient.post(API_ENDPOINTS.UPLOADS.ATTACHMENT, formDataUpload, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (response.data.success && response.data.data?.url) {
        // Construct full URL from relative path
        const baseUrl = API_CONFIG.BASE_URL.replace('/api', '');
        const fullUrl = `${baseUrl}${response.data.data.url}`;
        return fullUrl;
      }

      throw new Error('Upload failed');
    } catch (error: any) {
      console.error('Image upload failed:', error);
      alert('Failed to upload image. Please try again.');
      throw error;
    } finally {
      setIsUploading(false);
    }
  }, []);

  // Handle paste event for image uploads
  const handlePaste = useCallback(
    async (event: React.ClipboardEvent) => {
      const items = event.clipboardData?.items;
      if (!items) return;

      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        if (item.type.indexOf('image') !== -1) {
          event.preventDefault();
          const file = item.getAsFile();
          if (file) {
            const url = await handleImageUpload(file);
            const imageMarkdown = `\n![Image](${url})\n`;
            setFormData({
              ...formData,
              content: formData.content + imageMarkdown,
            });
          }
        }
      }
    },
    [formData.content, handleImageUpload]
  );

  // Handle file input for image uploads
  const handleImageSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const url = await handleImageUpload(file);
      const imageMarkdown = `\n![Image](${url})\n`;
      setFormData({
        ...formData,
        content: formData.content + imageMarkdown,
      });
      // Reset the input
      event.target.value = '';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    // Check if user is authenticated
    if (!user) {
      alert('You must be logged in to edit a post');
      router.push('/login');
      return;
    }

    try {
      // Validate form data
      postSchema.parse(formData);
      setIsSubmitting(true);

      // Update post via API
      const updatedPost = await PostService.updatePost(postId, {
        title: formData.title,
        content: formData.content,
        type: formData.type,
        tags: formData.tags.length > 0 ? formData.tags : undefined,
      });

      console.log('Post updated successfully:', updatedPost);

      // Redirect to the post detail page
      router.push(`/post/${postId}`);
    } catch (error: any) {
      console.error('Error updating post:', error);

      if (error instanceof z.ZodError) {
        const fieldErrors: Record<string, string> = {};
        error.issues.forEach((err: z.ZodIssue) => {
          if (err.path[0]) {
            fieldErrors[err.path[0].toString()] = err.message;
          }
        });
        setErrors(fieldErrors);
      } else {
        alert(error.message || 'Failed to update post. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-base-200">
        <Navbar />
        <div className="flex items-center justify-center py-12">
          <div className="text-base-content/60">Loading post...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200">
      <Navbar />

      {/* Main Content */}
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-base-content">Edit Post</h1>
            <p className="text-sm text-base-content/60 mt-1">Update your post</p>
          </div>
          <div className="flex items-center gap-3">
            <Button type="button" variant="ghost" onClick={() => router.back()}>
              Cancel
            </Button>
            <Button
              type="button"
              variant="primary"
              onClick={handleSubmit}
              loading={isSubmitting}
              className="gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
              Update
            </Button>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Top Section - Title, Type, Tags */}
          <div className="card bg-base-100 shadow-md border border-base-300 p-6 mb-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Post Type */}
              <div>
                <label className="block text-sm font-medium text-base-content/70 mb-2">
                  Post Type
                </label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value as PostType })}
                  className="w-full px-4 py-2.5 bg-base-200 text-base-content rounded-lg border border-base-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                >
                  <option value="QUESTION">Question</option>
                  <option value="PROBLEM">Problem</option>
                  <option value="IDEA">Idea</option>
                  <option value="TUTORIAL">Tutorial</option>
                  <option value="DISCUSSION">Discussion</option>
                  <option value="SHOWCASE">Showcase</option>
                  <option value="ANNOUNCEMENT">Announcement</option>
                </select>
              </div>

              {/* Title */}
              <div className="lg:col-span-2">
                <Input
                  label="Title"
                  value={formData.title}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  placeholder="Enter a descriptive title"
                  error={errors.title}
                />
              </div>
            </div>

            {/* Tags */}
            <div className="mt-6">
              <label className="block text-sm font-medium text-base-content/70 mb-2">
                Tags (Optional)
              </label>
              <div className="flex gap-2 mb-3">
                <input
                  type="text"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
                  placeholder="Add tag (press Enter)"
                  className="flex-1 px-4 py-2 bg-base-200 text-base-content rounded-lg border border-base-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all placeholder:text-base-content/50"
                />
                <Button type="button" onClick={handleAddTag} variant="secondary">
                  Add Tag
                </Button>
                {/* Hidden file input for image uploads */}
                <input
                  type="file"
                  id="imageUpload"
                  accept="image/*"
                  onChange={handleImageSelect}
                  className="hidden"
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => document.getElementById('imageUpload')?.click()}
                  disabled={isUploading}
                  className="gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  {isUploading ? 'Uploading...' : 'Upload Image'}
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {formData.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-primary/10 text-primary rounded-md flex items-center gap-2 text-sm"
                  >
                    #{tag}
                    <button
                      type="button"
                      onClick={() => handleRemoveTag(tag)}
                      className="hover:text-primary/80 text-lg leading-none"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
              {errors.tags && <p className="mt-1 text-sm text-error">{errors.tags}</p>}
            </div>
          </div>

          {/* Two Column Layout - Editor & Preview */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Editor Section */}
            <div className="card bg-base-100 shadow-md border border-base-300 overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-base-300">
                <h2 className="text-sm font-semibold text-base-content">Editor</h2>
                <div className="flex items-center gap-2 text-xs text-base-content/60">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  Supports Markdown & paste images
                </div>
              </div>
              <div className="prose-editor" data-color-mode="dark" onPaste={handlePaste}>
                <MDEditor
                  value={formData.content}
                  onChange={(val) => setFormData({ ...formData, content: val || '' })}
                  preview="edit"
                  height={600}
                  visibleDragbar={false}
                  highlightEnable={false}
                  className="bg-neutral-900! border-0!"
                  textareaProps={{
                    placeholder:
                      'Write your post content here... You can use Markdown formatting and paste images directly.',
                  }}
                />
              </div>
              {errors.content && (
                <div className="px-4 py-2 border-t border-base-300">
                  <p className="text-sm text-error">{errors.content}</p>
                </div>
              )}
            </div>

            {/* Preview Section */}
            <div className="card bg-base-100 shadow-md border border-base-300 overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-base-300">
                <h2 className="text-sm font-semibold text-base-content">Preview</h2>
                <span className="text-xs text-base-content/60">Live Preview</span>
              </div>
              <div className="p-6 prose prose-invert prose-purple max-w-none min-h-144 overflow-y-auto">
                {formData.content ? (
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>{formData.content}</ReactMarkdown>
                ) : (
                  <div className="text-base-content/50 italic">
                    Your content preview will appear here...
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Help Section */}
          <div className="mt-4 p-4 card bg-base-200/50 border border-base-300">
            <div className="flex items-start gap-3">
              <svg
                className="w-5 h-5 text-primary shrink-0 mt-0.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                />
              </svg>
              <div className="text-sm text-base-content/70">
                <p className="font-medium text-base-content mb-1">Writing Tips:</p>
                <ul className="space-y-1 list-disc list-inside">
                  <li>Use markdown formatting for better readability</li>
                  <li>Add code blocks with syntax highlighting using triple backticks</li>
                  <li>Paste images directly or click the Upload Image button</li>
                  <li>Preview your post before updating</li>
                </ul>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
