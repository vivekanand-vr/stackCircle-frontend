/**
 * Create Post Page
 * Full-featured markdown editor with live preview and image upload
 * Protected route - requires authentication
 */

'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import dynamic from 'next/dynamic';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import PageHeader from '@/components/layout/PageHeader';
import { Button } from '@/components/ui/Button';
import { Dropdown } from '@/components/ui/Dropdown';
import { useManagePost } from '@/hooks/posts/useManagePost';
import { useTour } from '@/hooks';
import { getImageAcceptTypes } from '@/lib/utils/helpers';
import { rehypeYouTube } from '@/lib/utils/rehype-youtube';
import { GuidedTour } from '@/components/feed/GuidedTour';
import { createPostTourSteps } from '@/lib/constants/tour';
import type { PostType } from '@/lib/types/post.types';
import { customCommands } from '@/lib/constants/mdEditor';
import { ImageIcon, Send, HelpCircle } from 'lucide-react';
import { POST_TYPE_OPTIONS } from '@/lib/constants';
import Chip from '@/components/ui/Chip';
import TagAutocomplete from '@/components/posts/TagAutocomplete';
import ImportMarkdownButton from '@/components/posts/ImportMarkdownButton';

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
    isMaxTagsReached,
    setTagInput,
    updateFormField,
    handleAddTag,
    handleRemoveTag,
    handlePaste,
    handleImageSelect,
    handleSubmit,
  } = useManagePost();

  const { isTourActive, completeTour, skipTour, checkAndStartTour } = useTour();

  // Check if tour should auto-start when arriving from feed
  useEffect(() => {
    checkAndStartTour();
  }, [checkAndStartTour]);

  return (
    <>
      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Header - Title and Actions */}
        <div className="mb-6">
          <PageHeader
            title="Create Post"
            subtitle="Share your ideas, questions, or discussions with the community"
            backTitle="Back to feed"
            backRoute="/feed"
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
              data-tour="post-submit"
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
            <div className="px-6 py-4 border-b border-base-300" data-tour="post-title">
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
                data-tour="post-type"
              />

              <div className="h-6 w-px bg-base-300"></div>

              {/* Tag Autocomplete */}
              <div data-tour="post-tags">
                <TagAutocomplete
                  value={tagInput}
                  onChange={setTagInput}
                  onSelectTag={(tagName) => {
                    updateFormField('tags', [...formData.tags, tagName]);
                  }}
                  selectedTags={formData.tags}
                  disabled={isMaxTagsReached}
                  maxTags={5}
                />
              </div>

              <div className="h-6 w-px bg-base-300"></div>

              {/* Import Markdown Button */}
              <ImportMarkdownButton
                onImport={(content) => updateFormField('content', content)}
                disabled={isSubmitting}
                className="hidden sm:flex"
                data-tour="post-import"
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
                data-tour="post-image-upload"
              >
                {isUploading ? 'Uploading...' : 'Image'}
              </Button>

              {/* Markdown Guide Help Button */}
              <Button
                type="button"
                variant="outline"
                iconLeft={<HelpCircle className="w-4 h-4" />}
                title="Markdown Guide"
                onClick={() => router.push('/markdown-guide')}
                data-tour="post-help"
              >
                <span className="hidden sm:inline">Help</span>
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
              <div className="flex flex-col" data-tour="post-editor">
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
              <div className="flex flex-col" data-tour="post-preview">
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

      {/* Guided Tour */}
      <GuidedTour
        steps={createPostTourSteps}
        isActive={isTourActive}
        onComplete={completeTour}
        onSkip={skipTour}
      />
    </>
  );
}
