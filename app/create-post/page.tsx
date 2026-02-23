/**
 * Create Post Page
 * Full-featured markdown editor with live preview and image upload
 */

'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import Navbar from '@/components/layout/Navbar';
import PageHeader from '@/components/PageHeader';
import { Button } from '@/components/ui/Button';
import PostEditorSkeleton from '@/components/shimmer/PostEditorSkeleton';
import { useCreatePost } from '@/hooks/useCreatePost';
import type { PostType } from '@/lib/types/post.types';
import * as commands from '@uiw/react-md-editor/commands';
import { Send } from 'lucide-react';

// Dynamic import to avoid SSR issues
const MDEditor = dynamic(() => import('@uiw/react-md-editor').then((mod) => mod.default), {
  ssr: false,
});

export default function CreatePostPage() {
  const router = useRouter();
  const {
    formData,
    tagInput,
    errors,
    isSubmitting,
    isUploading,
    isAuthLoading,
    isAuthenticated,
    setTagInput,
    updateFormField,
    handleAddTag,
    handleRemoveTag,
    handlePaste,
    handleImageSelect,
    handleSubmit,
  } = useCreatePost();

  // Filter out unwanted commands from the toolbar
  const customCommands = [
    commands.bold,
    commands.italic,
    commands.hr,
    commands.divider,
    commands.link,
    commands.quote,
    commands.code,
    commands.image,
    commands.divider,
    commands.unorderedListCommand,
    commands.orderedListCommand,
    commands.checkedListCommand,
  ];

  // Redirect if not authenticated (but only after auth is initialized)
  useEffect(() => {
    if (!isAuthLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthLoading, isAuthenticated, router]);

  // Show skeleton while auth is loading
  if (isAuthLoading) {
    return (
      <div className="min-h-screen bg-base-200">
        <Navbar />
        <PostEditorSkeleton />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200">
      <Navbar />

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Header - Title and Actions */}
        <div className="mb-6">
          <PageHeader
            title="Create Post"
            subtitle="Share your ideas, questions, or discussions with the community"
            backTitle="Back to feed"
          >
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
              <Send className="w-4 h-4" />
              Post
            </Button>
          </PageHeader>
        </div>

        {/* Single Unified Container */}
        <form onSubmit={handleSubmit}>
          <div className="bg-base-100 rounded-lg border border-base-300 overflow-hidden">
            {/* Title Input Section */}
            <div className="px-6 py-4 border-b border-base-300">
              <input
                type="text"
                value={formData.title}
                onChange={(e) => updateFormField('title', e.target.value)}
                placeholder="Enter a descriptive title"
                className="w-full text-2xl bg-transparent text-base-content outline-none placeholder:text-base-content/30"
              />
              {errors.title && <p className="mt-2 text-sm text-error">{errors.title}</p>}
            </div>

            {/* Toolbar Section - Type, Tags, Upload in one row */}
            <div className="px-6 py-3 border-b border-base-300 flex items-center gap-3">
              {/* Type Dropdown with Custom Chevron */}
              <div className="relative">
                <select
                  value={formData.type}
                  onChange={(e) => updateFormField('type', e.target.value as PostType)}
                  className="appearance-none px-4 py-2 pr-10 bg-base-200/50 text-base-content text-sm rounded-lg border border-base-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all cursor-pointer"
                >
                  <option value="QUESTION">Question</option>
                  <option value="PROBLEM">Problem</option>
                  <option value="IDEA">Idea</option>
                  <option value="TUTORIAL">Tutorial</option>
                  <option value="DISCUSSION">Discussion</option>
                  <option value="SHOWCASE">Showcase</option>
                  <option value="ANNOUNCEMENT">Announcement</option>
                </select>
                <svg
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-base-content/50 pointer-events-none"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>

              <div className="h-6 w-px bg-base-300"></div>

              {/* Tag Input */}
              <div className="flex items-center gap-2 flex-1">
                <input
                  type="text"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
                  placeholder="Add tags..."
                  className="flex-1 px-3 py-2 text-sm bg-transparent text-base-content outline-none placeholder:text-base-content/30"
                />
                {tagInput && (
                  <button
                    type="button"
                    onClick={handleAddTag}
                    className="text-sm text-primary hover:text-primary/80 font-medium"
                  >
                    Add
                  </button>
                )}
              </div>

              <div className="h-6 w-px bg-base-300"></div>

              {/* Upload Image Button */}
              <input
                type="file"
                id="imageUpload"
                accept="image/*"
                onChange={handleImageSelect}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => document.getElementById('imageUpload')?.click()}
                disabled={isUploading}
                className="flex items-center gap-2 px-3 py-2 text-sm text-base-content/70 hover:text-base-content transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                {isUploading ? 'Uploading...' : 'Image'}
              </button>
            </div>

            {/* Tags Display */}
            {formData.tags.length > 0 && (
              <div className="px-6 py-3 border-b border-base-300 flex flex-wrap gap-2">
                {formData.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-primary/10 text-primary rounded-md flex items-center gap-2 text-sm"
                  >
                    #{tag}
                    <button
                      type="button"
                      onClick={() => handleRemoveTag(tag)}
                      className="hover:text-primary/80 text-base leading-none"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
            {errors.tags && (
              <div className="px-6 py-2 border-b border-base-300">
                <p className="text-sm text-error">{errors.tags}</p>
              </div>
            )}

            {/* Editor and Preview - Side by Side with Divider */}
            <div className="grid grid-cols-1 lg:grid-cols-2 divide-x divide-base-300">
              {/* Editor Section */}
              <div className="flex flex-col">
                <div className="prose-editor" data-color-mode="dark" onPaste={handlePaste}>
                  <MDEditor
                    value={formData.content}
                    onChange={(val) => updateFormField('content', val || '')}
                    preview="edit"
                    height="calc(100vh - 350px)"
                    visibleDragbar={false}
                    highlightEnable={false}
                    className="custom-md-editor"
                    commands={customCommands}
                    extraCommands={[]}
                    textareaProps={{
                      placeholder:
                        'Write your post content here... You can use Markdown formatting and paste images directly.',
                    }}
                  />
                </div>
                {errors.content && (
                  <div className="px-4 py-2 border-t border-base-300 bg-base-200/20">
                    <p className="text-sm text-error">{errors.content}</p>
                  </div>
                )}
              </div>

              {/* Preview Section */}
              <div className="flex flex-col">
                <div
                  className="p-6 prose prose-invert prose-purple max-w-none overflow-y-auto bg-base-100"
                  style={{ height: 'calc(100vh - 350px)' }}
                >
                  {formData.content ? (
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>{formData.content}</ReactMarkdown>
                  ) : (
                    <div className="text-base-content/30 text-sm">
                      Your content preview will appear here...
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
