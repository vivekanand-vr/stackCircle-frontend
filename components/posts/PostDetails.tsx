'use client';

import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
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
    <div className="card bg-base-100 shadow-md border border-base-300 p-4 sm:p-6 mb-6">
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Vote Section */}
        <div className="flex sm:flex-col flex-row items-center gap-2 sm:gap-2">
          <button
            onClick={() => onVote('up')}
            className={`p-2 rounded-lg hover:bg-base-200 transition-colors ${
              userVote === 'up' ? 'text-primary bg-base-200' : 'text-base-content/60'
            }`}
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 4l-8 8h5v8h6v-8h5z" />
            </svg>
          </button>
          <span
            className={`text-lg font-bold ${
              score > 0 ? 'text-primary' : score < 0 ? 'text-error' : 'text-base-content/70'
            }`}
          >
            {score}
          </span>
          <button
            onClick={() => onVote('down')}
            className={`p-2 rounded-lg hover:bg-base-200 transition-colors ${
              userVote === 'down' ? 'text-error bg-base-200' : 'text-base-content/60'
            }`}
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 20l8-8h-5V4H9v8H4z" />
            </svg>
          </button>
        </div>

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
            <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center text-base-content font-semibold">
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

          {/* Post Content */}
          <div
            className="text-base-content/80 mb-4 prose prose-invert prose-purple max-w-full wrap-break-word whitespace-pre-wrap"
            style={{ wordBreak: 'break-word', overflowWrap: 'anywhere' }}
          >
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.content}</ReactMarkdown>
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

          {/* Stats */}
          <div className="flex items-center gap-4 text-sm text-base-content/60 pt-4 border-t border-base-300">
            <div className="flex items-center gap-1.5">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                />
              </svg>
              <span>{post.viewCount} views</span>
            </div>
            <div className="flex items-center gap-1.5">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z"
                />
              </svg>
              <span>{commentsCount} comments</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
