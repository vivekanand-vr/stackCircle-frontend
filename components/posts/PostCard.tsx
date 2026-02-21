/**
 * PostCard Component
 * Displays a post in the feed with title, content preview, author info, and stats
 */

'use client';

import React from 'react';
import Link from 'next/link';
import { formatDistanceToNow } from 'date-fns';

interface PostCardProps {
  id: string;
  title: string;
  content: string;
  author: {
    id: string;
    username: string;
    profileImage?: string;
  };
  type: string;
  upvotes: number;
  views: number;
  commentCount: number;
  createdAt: string;
  tags?: string[];
}

export default function PostCard({
  id,
  title,
  content,
  author,
  type,
  upvotes,
  views,
  commentCount,
  createdAt,
  tags,
}: PostCardProps) {
  const getTypeColor = (type: string) => {
    switch (type) {
      case 'QUESTION':
        return 'text-accent-blue';
      case 'PROBLEM':
        return 'text-amber-400';
      case 'IDEA':
        return 'text-accent-green';
      case 'TUTORIAL':
        return 'text-primary-400';
      case 'DISCUSSION':
        return 'text-primary-400';
      case 'SHOWCASE':
        return 'text-accent-blue';
      case 'ANNOUNCEMENT':
        return 'text-accent-orange';
      default:
        return 'text-neutral-400';
    }
  };

  const timeAgo = formatDistanceToNow(new Date(createdAt), { addSuffix: true });

  return (
    <div className="bg-surface-dark border border-neutral-700/50 rounded-lg p-4 hover:border-primary-500/50 transition-all duration-300 group">
      <div className="flex items-start gap-3">
        {/* Author Avatar */}
        <Link href={`/profile/${author.username}`}>
          <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center text-white font-semibold shrink-0 cursor-pointer hover:ring-2 hover:ring-primary-500 transition-all">
            {author.profileImage ? (
              <img
                src={author.profileImage}
                alt={author.username}
                className="w-full h-full rounded-full object-cover"
              />
            ) : (
              <span>{author.username[0].toUpperCase()}</span>
            )}
          </div>
        </Link>

        {/* Post Content */}
        <div className="flex-1 min-w-0">
          {/* Author Info */}
          <div className="flex items-center gap-2 mb-2">
            <Link
              href={`/profile/${author.username}`}
              className="text-neutral-300 hover:text-primary-400 font-medium text-sm transition-colors"
            >
              {author.username}
            </Link>
            <span className="text-neutral-500 text-xs">·</span>
            <span className="text-neutral-500 text-xs">{timeAgo}</span>
          </div>

          {/* Post Title */}
          <Link href={`/post/${id}`}>
            <h3 className="text-white text-base font-semibold mb-2 group-hover:text-primary-400 transition-colors line-clamp-2 cursor-pointer">
              {title}
            </h3>
          </Link>

          {/* Post Content Preview */}
          <p className="text-neutral-400 text-sm mb-3 line-clamp-2">
            {content}
          </p>

          {/* Tags */}
          {tags && tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-3">
              {tags.slice(0, 3).map((tag, index) => (
                <span
                  key={index}
                  className="px-2 py-1 bg-neutral-800/50 text-primary-400 text-xs rounded-md hover:bg-neutral-800 transition-colors cursor-pointer"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Stats */}
          <div className="flex items-center gap-4 text-sm text-neutral-500">
            {/* Upvotes */}
            <div className="flex items-center gap-1.5 hover:text-primary-400 transition-colors cursor-pointer">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 15l7-7 7 7"
                />
              </svg>
              <span>{upvotes}</span>
            </div>

            {/* Views */}
            <div className="flex items-center gap-1.5">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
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
              <span>{views}</span>
            </div>

            {/* Comments */}
            <div className="flex items-center gap-1.5 hover:text-primary-400 transition-colors cursor-pointer">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z"
                />
              </svg>
              <span>{commentCount}</span>
            </div>
          </div>
        </div>

        {/* Three-dot Menu */}
        <button className="text-neutral-500 hover:text-neutral-300 transition-colors p-1 opacity-0 group-hover:opacity-100">
          <svg
            className="w-5 h-5"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
          </svg>
        </button>
      </div>
    </div>
  );
}
