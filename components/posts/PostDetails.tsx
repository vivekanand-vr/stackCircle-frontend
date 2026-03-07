'use client';

import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import { ThumbsUp, ThumbsDown, Eye, MessageSquare, Bookmark, Flag, Send } from 'lucide-react';
import { getImageUrl } from '@/lib/utils/helpers';
import { rehypeYouTube } from '@/lib/utils/rehype-youtube';
import { useBookmark, useReport } from '@/hooks';
import Chip from '@/components/ui/Chip';
import ReportModal from '@/components/reports/ReportModal';
import type { Post } from '@/lib/types/post.types';

interface PostDetailsProps {
  post: Post;
  score: number;
  timeAgo: string;
  userVote: 'like' | 'dislike' | null;
  commentsCount: number;
  onVote: (type: 'like' | 'dislike') => void;
}

export default function PostDetails({
  post,
  score,
  timeAgo,
  userVote,
  commentsCount,
  onVote,
}: PostDetailsProps) {
  const {
    isBookmarked,
    isLoading: isBookmarkLoading,
    toggleBookmark,
  } = useBookmark({
    postId: post.id,
    initialIsBookmarked: post.isBookmarked,
  });

  const handleShare = async () => {
    const url = typeof window !== 'undefined' ? window.location.href : '';
    if (!url) return;

    try {
      if (navigator.share) {
        await navigator.share({ title: post.title, text: post.title, url });
        return;
      }
    } catch (err) {
      // If share dialog is cancelled or fails, continue to copy fallback.
    }

    try {
      await navigator.clipboard?.writeText(url);
    } catch (err) {
      // Ignore clipboard errors; there is no further fallback.
    }
  };

  const { isModalOpen, isSubmitting, error, openModal, closeModal, submitReport } = useReport({
    postId: post.id,
  });

  return (
    <div className="card bg-base-100 shadow-md border border-base-300 p-3 sm:p-4 md:p-6 mb-4 sm:mb-6 rounded-xl sm:rounded-2xl">
      {/* Post Content */}
      <div className="flex-1 min-w-0">
        {/* Type Badge */}
        <span className="inline-block px-2 sm:px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full mb-2 sm:mb-3">
          {post.type}
        </span>

        {/* Title */}
        <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-base-content mb-3 sm:mb-4 wrap-break-word">
          {post.title}
        </h1>

        {/* Author Info */}
        <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-primary flex items-center justify-center text-base-content font-semibold border-2 border-img shrink-0">
            {getImageUrl(post.author.profileImage) ? (
              <img
                src={getImageUrl(post.author.profileImage)!}
                alt={post.author.username}
                className="w-full h-full rounded-full object-cover"
              />
            ) : (
              <span>{post.author.username[0].toUpperCase()}</span>
            )}
          </div>
          <div className="min-w-0">
            <div className="text-primary hover:text-primary/80 font-medium cursor-pointer text-sm sm:text-base truncate">
              {post.author.username}
            </div>
            <div className="text-base-content/60 text-xs sm:text-sm truncate">
              {post.author.reputation} reputation • {timeAgo}
            </div>
          </div>
        </div>

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-3 sm:mb-4">
            {post.tags.map((tagObj) => (
              <Chip key={tagObj.tagId} variant="primary" size="md">
                #{tagObj.tag.name}
              </Chip>
            ))}
          </div>
        )}

        {/* Post Content */}
        <div
          className="text-base-content/80 mb-3 sm:mb-4 prose prose-invert prose-purple max-w-full wrap-break-word whitespace-pre-wrap text-sm sm:text-base"
          style={{ wordBreak: 'break-word', overflowWrap: 'anywhere' }}
        >
          <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw, rehypeYouTube]}>
            {post.content}
          </ReactMarkdown>
        </div>

        {/* Actions & Stats */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 pt-3 sm:pt-4 border-t border-base-300">
          {/* Like Button */}
          <button
            onClick={() => onVote('like')}
            className={`group relative overflow-hidden flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg transition-all text-xs sm:text-sm font-medium ${
              userVote === 'like'
                ? 'bg-primary/10 text-info border border-success/30'
                : 'bg-base-200 text-base-content/70 hover:bg-base-300 border border-transparent'
            }`}
          >
            <span
              className="absolute -left-6 -top-6 h-12 w-12 rounded-full bg-primary/10 opacity-0 scale-0 group-hover:scale-100 group-hover:opacity-60 transition-all duration-500 blur-lg"
              aria-hidden="true"
            />
            <ThumbsUp className="relative w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:scale-110 group-hover:rotate-3 group-active:scale-95" />
            <span className="relative transition-transform duration-300 group-hover:-translate-y-0.5 group-active:translate-y-0">
              {post.likeCount}
            </span>
          </button>

          {/* Dislike Button */}
          <button
            onClick={() => onVote('dislike')}
            className={`group relative overflow-hidden flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg transition-all text-xs sm:text-sm font-medium ${
              userVote === 'dislike'
                ? 'bg-error/10 text-error border border-error/30'
                : 'bg-base-200 text-base-content/70 hover:bg-base-300 border border-transparent'
            }`}
          >
            <span
              className="absolute -left-6 -top-6 h-12 w-12 rounded-full bg-error/15 opacity-0 scale-0 group-hover:scale-100 group-hover:opacity-60 transition-all duration-500 blur-lg"
              aria-hidden="true"
            />
            <ThumbsDown className="relative w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:scale-110 group-hover:-rotate-3 group-active:scale-95" />
            <span className="relative transition-transform duration-300 group-hover:-translate-y-0.5 group-active:translate-y-0">
              {post.dislikeCount}
            </span>
          </button>

          {/* Divider */}
          <div className="h-5 sm:h-6 w-px bg-base-300 hidden md:block"></div>

          {/* Bookmark Button */}
          <button
            onClick={toggleBookmark}
            disabled={isBookmarkLoading}
            className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg transition-all text-xs sm:text-sm font-medium ${
              isBookmarked
                ? 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/30'
                : 'bg-base-200 text-base-content/70 hover:bg-base-300 border border-transparent'
            } disabled:opacity-50 disabled:cursor-not-allowed`}
            title={isBookmarked ? 'Remove bookmark' : 'Bookmark post'}
          >
            <Bookmark
              className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${isBookmarked ? 'fill-yellow-500' : ''}`}
            />
            <span className="hidden sm:inline">{isBookmarked ? 'Saved' : 'Save'}</span>
          </button>

          {/* Share Button */}
          <button
            onClick={handleShare}
            className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg transition-all text-xs sm:text-sm font-medium bg-base-200 text-base-content/70 hover:bg-primary/10 hover:text-primary border border-transparent hover:border-primary/30"
            title="Share post"
          >
            <Send className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span className="hidden sm:inline">Share</span>
          </button>

          {/* Report Button */}
          <button
            onClick={openModal}
            className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg transition-all text-xs sm:text-sm font-medium bg-base-200 text-base-content/70 hover:bg-error/10 hover:text-error border border-transparent hover:border-error/30"
            title="Report post"
          >
            <Flag className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span className="hidden sm:inline">Report</span>
          </button>

          {/* Meta Stats */}
          <div className="ml-auto flex items-center gap-3 sm:gap-4 text-base-content/60 text-xs sm:text-sm">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span className="hidden xs:inline">{post.viewCount} views</span>
              <span className="xs:hidden">{post.viewCount}</span>
            </div>
            <div className="flex items-center gap-1.5 sm:gap-2">
              <MessageSquare className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span className="hidden xs:inline">{commentsCount} comments</span>
              <span className="xs:hidden">{commentsCount}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Report Modal */}
      <ReportModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onSubmit={submitReport}
        isSubmitting={isSubmitting}
        error={error}
        contentType="post"
      />
    </div>
  );
}
