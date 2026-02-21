/**
 * Home Page - Main Discussion Feed
 * Displays posts with filtering and sorting options
 */

'use client';

import React, { useState, useEffect } from 'react';
import TopNavigation from '@/components/layout/TopNavigation';
import PostCard from '@/components/posts/PostCard';
import { PostService } from '@/lib/api/services/post.service';
import { PAGINATION } from '@/config/env';
import type { PostListItem, PostType } from '@/lib/types/post.types';
import type { PostSortBy } from '@/lib/types/common.types';

interface PostCardData {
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

export default function HomePage() {
  const [posts, setPosts] = useState<PostCardData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [sortBy, setSortBy] = useState<PostSortBy>('popularity');
  const [currentPage, setCurrentPage] = useState<number>(PAGINATION.DEFAULT_PAGE);
  const [totalPages, setTotalPages] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [topLikedPosts, setTopLikedPosts] = useState<PostListItem[]>([]);

  // Fetch top liked posts
  useEffect(() => {
    const fetchTopLiked = async () => {
      try {
        const topPosts = await PostService.getTopLikedPosts();
        setTopLikedPosts(topPosts);
      } catch (error) {
        console.error('Failed to fetch top liked posts:', error);
      }
    };

    fetchTopLiked();
  }, []);

  // Fetch posts from API
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setIsLoading(true);
        const response = await PostService.getPosts({
          page: currentPage,
          limit: PAGINATION.DEFAULT_LIMIT,
          sort: sortBy,
        });

        // Transform API response to match PostCard props
        const transformedPosts: PostCardData[] = response.items.map((post: PostListItem) => ({
          id: post.id,
          title: post.title,
          content: post.content,
          author: post.author,
          type: post.type,
          upvotes: post.likeCount - post.dislikeCount,
          views: post.viewCount,
          commentCount: post.commentCount,
          createdAt: post.createdAt,
          tags: post.tags?.map(pt => pt.tag.name),
        }));

        if (currentPage === 1) {
          setPosts(transformedPosts);
        } else {
          setPosts(prev => [...prev, ...transformedPosts]);
        }

        setTotalPages(response.pagination.totalPages);
        setHasMore(response.pagination.hasNext);
      } catch (error: any) {
        console.error('Failed to fetch posts:', error);
        // Keep existing posts or show empty state
        if (currentPage === 1) {
          setPosts([]);
          setHasMore(false);
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchPosts();
  }, [sortBy, currentPage]);

  const handleLoadMore = () => {
    if (hasMore && !isLoading) {
      setCurrentPage(prev => prev + 1);
    }
  };

  const handleSortChange = (newSort: PostSortBy) => {
    setSortBy(newSort);
    setCurrentPage(1);
    setPosts([]);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Top Navigation */}
      <TopNavigation />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Content - Posts Feed */}
          <div className="lg:col-span-2 space-y-4">
            {/* Sort Options */}
            <div className="flex items-center gap-4 mb-6">
              <button
                onClick={() => handleSortChange('popularity')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  sortBy === 'popularity'
                    ? 'bg-primary-500/10 text-primary-400 border border-primary-500/30'
                    : 'text-neutral-400 hover:text-neutral-200'
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
                Most Popular
              </button>
              <button
                onClick={() => handleSortChange('newest')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  sortBy === 'newest'
                    ? 'bg-primary-500/10 text-primary-400 border border-primary-500/30'
                    : 'text-neutral-400 hover:text-neutral-200'
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Newest
              </button>
              <button
                onClick={() => handleSortChange('most_commented')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  sortBy === 'most_commented'
                    ? 'bg-primary-500/10 text-primary-400 border border-primary-500/30'
                    : 'text-neutral-400 hover:text-neutral-200'
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                Most Discussed
              </button>
            </div>

            {/* Loading State */}
            {isLoading && posts.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
                <p className="text-neutral-400 mt-4">Loading posts...</p>
              </div>
            ) : posts.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 bg-surface-dark border border-neutral-700 rounded-lg">
                <svg className="w-16 h-16 text-neutral-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <p className="text-neutral-400 text-lg">No posts found</p>
                <p className="text-neutral-500 text-sm mt-2">Be the first to create a post!</p>
              </div>
            ) : (
              <>
                {/* Posts List */}
                <div className="space-y-3">
                  {posts.map((post) => (
                    <PostCard key={post.id} {...post} />
                  ))}
                </div>

                {/* Pagination Info & Load More */}
                <div className="flex flex-col items-center gap-3 pt-6">
                  {totalPages > 0 && (
                    <p className="text-neutral-500 text-sm">
                      Page {currentPage} of {totalPages}
                    </p>
                  )}
                  
                  {hasMore && (
                    <button
                      onClick={handleLoadMore}
                      disabled={isLoading}
                      className="px-6 py-3 bg-surface-dark border border-neutral-700 text-neutral-300 rounded-lg hover:border-primary-500 hover:text-primary-400 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isLoading ? (
                        <span className="flex items-center gap-2">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-500"></div>
                          Loading...
                        </span>
                      ) : (
                        'Load More Posts'
                      )}
                    </button>
                  )}
                </div>
              </>
            )}
          </div>

          {/* Right Sidebar - Explore */}
          <div className="hidden lg:block">
            <div className="sticky top-20 bg-surface-dark border border-neutral-700 rounded-lg p-5">
              <div className="flex items-center gap-2 mb-4">
                <svg className="w-5 h-5 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <h2 className="text-lg font-bold text-white">Explore</h2>
              </div>

              {/* Top Liked Posts */}
              <div className="space-y-4">
                {topLikedPosts.length > 0 ? (
                  topLikedPosts.slice(0, 5).map((post) => (
                    <a
                      key={post.id}
                      href={`/post/${post.id}`}
                      className="block group cursor-pointer"
                    >
                      <h3 className="text-white font-medium group-hover:text-primary-400 transition-colors truncate">
                        {post.title.length > 50 ? `${post.title.substring(0, 50)}...` : post.title}
                      </h3>
                      <div className="flex items-center gap-2 mt-1">
                        <p className="text-xs text-neutral-500">
                          {post.tags && post.tags.length > 0 && `#${post.tags[0].tag.name}`}
                        </p>
                        <span className="text-xs text-neutral-600">•</span>
                        <p className="text-xs text-neutral-500">
                          {post.likeCount} likes
                        </p>
                      </div>
                    </a>
                  ))
                ) : (
                  <p className="text-neutral-500 text-sm">Loading top posts...</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}