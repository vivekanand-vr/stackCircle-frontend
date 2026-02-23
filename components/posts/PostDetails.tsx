'use client';

import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { ThumbsUp, ThumbsDown, Eye, MessageSquare } from 'lucide-react';
import { getImageUrl } from '@/lib/utils/helpers';
import type { Post } from '@/lib/types/post.types';

interface PostDetailsProps {
  post: Post;
  score: number;
  timeAgo: string;
  userVote: 'up' | 'down' | null;
  commentsCount: number;
  onVote: (type: 'up' | 'down') => void;
}

export default function PostDetails({
  post,
  score,
  timeAgo,
  userVote,
  commentsCount,
  onVote,
}: PostDetailsProps) {
  return (
    <div className="card bg-base-100 shadow-md border border-base-300 p-4 sm:p-6 mb-6 rounded-2xl">
      {/* Post Content */}
      <div className="flex-1 min-w-0">
        {/* Type Badge */}
        <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full mb-3">
          {post.type}
        </span>

        {/* Title */}
        <h1 className="text-xl sm:text-2xl font-bold text-base-content mb-4 wrap-break-word">
          {post.title}
        </h1>

        {/* Author Info */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center text-base-content font-semibold border-2 border-img">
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
          <div>
            <div className="text-primary hover:text-primary/80 font-medium cursor-pointer">
              {post.author.username}
            </div>
            <div className="text-base-content/60 text-sm">
              {post.author.reputation} reputation • {timeAgo}
            </div>
          </div>
        </div>

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {post.tags.map((tagObj) => (
              <span
                key={tagObj.tagId}
                className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-md hover:bg-primary/20 transition-colors cursor-pointer"
              >
                #{tagObj.tag.name}
              </span>
            ))}
          </div>
        )}

        {/* Post Content */}
        <div
          className="text-base-content/80 mb-4 prose prose-invert prose-purple max-w-full wrap-break-word whitespace-pre-wrap"
          style={{ wordBreak: 'break-word', overflowWrap: 'anywhere' }}
        >
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.content}</ReactMarkdown>
        </div>

        {/* Actions & Stats */}
        <div className="flex flex-wrap items-center gap-3 pt-4">
          {/* Like Button */}
          <button
            onClick={() => onVote('up')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all text-sm font-medium ${
              userVote === 'up'
                ? 'bg-primary/10 text-primary border border-primary/30'
                : 'bg-base-200 text-base-content/70 hover:bg-base-300 border border-transparent'
            }`}
          >
            <ThumbsUp className="w-4 h-4" />
            <span>{post.likeCount}</span>
          </button>

          {/* Dislike Button */}
          <button
            onClick={() => onVote('down')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all text-sm font-medium ${
              userVote === 'down'
                ? 'bg-error/10 text-error border border-error/30'
                : 'bg-base-200 text-base-content/70 hover:bg-base-300 border border-transparent'
            }`}
          >
            <ThumbsDown className="w-4 h-4" />
            <span>{post.dislikeCount}</span>
          </button>

          {/* Divider */}
          <div className="h-6 w-px bg-base-300 hidden sm:block"></div>

          {/* Views */}
          <div className="flex items-center gap-2 text-base-content/60 text-sm">
            <Eye className="w-4 h-4" />
            <span>{post.viewCount} views</span>
          </div>

          {/* Comments */}
          <div className="flex items-center gap-2 text-base-content/60 text-sm">
            <MessageSquare className="w-4 h-4" />
            <span>{commentsCount} comments</span>
          </div>
        </div>
      </div>
    </div>
  );
}
