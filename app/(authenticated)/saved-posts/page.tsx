/**
 * Saved Posts Page - User's Bookmarked Posts
 * Displays all posts saved/bookmarked by the user
 * Protected route - requires authentication
 */

'use client';

import { useState } from 'react';
import PageHeader from '@/components/layout/PageHeader';
import PostCard from '@/components/posts/PostCard';
import { PostsListSkeleton } from '@/components/shimmer/PostCardSkeleton';
import Empty from '@/components/Empty';
import { Button } from '@/components/ui/Button';
import { useBookmarks } from '@/hooks';
import { Bookmark, ChevronDown } from 'lucide-react';
import type { PostSortBy } from '@/lib/types/common.types';

const SORT_OPTIONS: { value: PostSortBy; label: string }[] = [
  { value: 'newest', label: 'Newest' },
  { value: 'oldest', label: 'Oldest' },
  { value: 'most_liked', label: 'Most Liked' },
  { value: 'most_commented', label: 'Most Commented' },
  { value: 'popularity', label: 'Popular' },
  { value: 'trending', label: 'Trending' },
];

export default function SavedPostsPage() {
  const {
    posts,
    isLoading,
    sortBy,
    currentPage,
    totalPages,
    total,
    hasMore,
    handleLoadMore,
    handleSortChange,
  } = useBookmarks();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="space-y-6">
        {/* Header */}
        <PageHeader
          title="Saved Posts"
          backTitle="Back to feed"
          backRoute="/feed"
          subtitle={`Posts you've bookmarked for later. Total: ${total}`}
        />

        {/* Sort Options */}
        <div className="card bg-base-100 shadow-md border border-base-300 rounded-xl p-4">
          <div className="flex items-center gap-2 overflow-x-auto">
            {SORT_OPTIONS.map((option) => (
              <Button
                key={option.value}
                onClick={() => handleSortChange(option.value)}
                variant={sortBy === option.value ? 'primary' : 'ghost'}
                size="sm"
                className="whitespace-nowrap"
              >
                {option.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Posts List */}
        {isLoading && posts.length === 0 ? (
          <PostsListSkeleton />
        ) : posts.length === 0 ? (
          <Empty
            icon={Bookmark}
            title="No saved posts"
            subtitle="Posts you bookmark will appear here for easy access later"
          />
        ) : (
          <>
            {/* Posts List */}
            <div className="space-y-4">
              {posts.map((post) => (
                <PostCard key={post.id} {...post} />
              ))}
            </div>

            {/* Pagination Info & Load More */}
            <div className="flex flex-col items-center gap-4 pt-4">
              {totalPages > 0 && (
                <p className="text-base-content/60 text-sm">
                  Showing page {currentPage} of {totalPages} ({total} total saved posts)
                </p>
              )}

              {hasMore && (
                <Button
                  onClick={handleLoadMore}
                  variant="outline"
                  disabled={isLoading}
                  className="gap-2 w-full sm:w-auto"
                  loading={isLoading}
                >
                  {!isLoading && <ChevronDown className="w-4 h-4" />}
                  {isLoading ? 'Loading...' : 'Load More'}
                </Button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
