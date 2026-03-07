/**
 * Edit Post Page
 * Full-featured markdown editor with live preview for editing existing posts
 * Protected route - requires authentication
 */

'use client';

import { useParams, useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import PageHeader from '@/components/layout/PageHeader';
import { Button } from '@/components/ui/Button';
import { Dropdown } from '@/components/ui/Dropdown';
import { useManagePost } from '@/hooks/posts/useManagePost';
import { getImageAcceptTypes } from '@/lib/utils/helpers';
import { rehypeYouTube } from '@/lib/utils/rehype-youtube';
import type { PostType } from '@/lib/types/post.types';
import { customCommands } from '@/lib/constants/mdEditor';
import PostEditorSkeleton from '@/components/shimmer/PostEditorSkeleton';
import { POST_TYPE_OPTIONS } from '@/lib/constants';
import { ImageIcon } from 'lucide-react';
import Chip from '@/components/ui/Chip';
import ImportMarkdownButton from '@/components/posts/ImportMarkdownButton';

// Dynamic import to avoid SSR issues
const MDEditor = dynamic(() => import('@uiw/react-md-editor').then((mod) => mod.default), {
  ssr: false,
});

export default function EditPostPage() {
  const params = useParams();
  const router = useRouter();
  const postId = params.id as string;

  const {
    formData,
    tagInput,
    errors,
    isSubmitting,
    isUploading,
    isLoading,
    isMaxTagsReached,
    setTagInput,
    updateFormField,
    handleAddTag,
    handleRemoveTag,
    handlePaste,
    handleImageSelect,
    handleSubmit,
  } = useManagePost({ postId });

  if (isLoading) {
    return <PostEditorSkeleton />;
  }

  return (
    <>
      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Header - Title and Actions */}
        <div className="mb-6">
          <PageHeader
            title="Edit Post"
            subtitle="Update your post content and settings"
            backTitle="Back to post"
            backRoute={`/post/${postId}`}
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
              {/* Type Dropdown */}
              <Dropdown
                value={formData.type}
                onChange={(value) => updateFormField('type', value as PostType)}
                options={POST_TYPE_OPTIONS}
                className="w-44"
              />

              <div className="h-6 w-px bg-base-300"></div>

              {/* Tag Input */}
              <div className="flex items-center gap-2 flex-1">
                <input
                  type="text"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
                  placeholder={isMaxTagsReached ? 'Max tags reached' : 'Add tags...'}
                  disabled={isMaxTagsReached}
                  className="flex-1 px-3 py-2 text-sm bg-transparent text-base-content outline-none placeholder:text-base-content/30 disabled:opacity-50 disabled:cursor-not-allowed"
                />
                {tagInput && (
                  <button
                    type="button"
                    onClick={handleAddTag}
                    disabled={isMaxTagsReached}
                    className="text-sm text-primary hover:text-primary/80 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Add
                  </button>
                )}
              </div>

              <div className="h-6 w-px bg-base-300"></div>
              {/* Import Markdown Button */}
              <ImportMarkdownButton
                onImport={(content) => updateFormField('content', content)}
                disabled={isSubmitting}
                className="hidden sm:flex"
              />

              {/* Upload Image Button */}
              <input
                type="file"
                id="imageUpload"
                accept={getImageAcceptTypes()}
                onChange={handleImageSelect}
                className="hidden"
              />
              <Button
                type="button"
                onClick={() => document.getElementById('imageUpload')?.click()}
                disabled={isUploading}
                variant="outline"
                iconLeft={<ImageIcon className="w-4 h-4" />}
              >
                {isUploading ? 'Uploading...' : 'Image'}
              </Button>
            </div>

            {/* Tags Display */}
            {formData.tags.length > 0 && (
              <div className="px-6 py-3 border-b border-base-300 flex flex-wrap gap-2">
                {formData.tags.map((tag) => (
                  <Chip key={tag} variant="secondary" onRemove={() => handleRemoveTag(tag)}>
                    #{tag}
                  </Chip>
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
                    <ReactMarkdown
                      remarkPlugins={[remarkGfm]}
                      rehypePlugins={[rehypeRaw, rehypeYouTube]}
                    >
                      {formData.content}
                    </ReactMarkdown>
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
    </>
  );
}
