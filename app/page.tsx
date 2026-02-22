/**
 * Home Page - Main Discussion Feed
 * Displays posts with filtering and sorting options
 */

'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/context/AuthContext';
import Navbar from '@/components/layout/Navbar';
import TopPosts from '@/components/TopPosts';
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
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const [posts, setPosts] = useState<PostCardData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [sortBy, setSortBy] = useState<PostSortBy>('popularity');
  const [currentPage, setCurrentPage] = useState<number>(PAGINATION.DEFAULT_PAGE);
  const [totalPages, setTotalPages] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [topLikedPosts, setTopLikedPosts] = useState<PostListItem[]>([]);
  const [isLoadingTopPosts, setIsLoadingTopPosts] = useState(true);

  // Fetch top liked posts
  useEffect(() => {
    const fetchTopLiked = async () => {
      try {
        setIsLoadingTopPosts(true);
        const topPosts = await PostService.getTopLikedPosts();
        setTopLikedPosts(topPosts);
      } catch (error) {
        console.error('Failed to fetch top liked posts:', error);
      } finally {
        setIsLoadingTopPosts(false);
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
          tags: post.tags?.map((pt) => pt.tag.name),
        }));

        if (currentPage === 1) {
          setPosts(transformedPosts);
        } else {
          setPosts((prev) => [...prev, ...transformedPosts]);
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
      setCurrentPage((prev) => prev + 1);
    }
  };

  const handleSortChange = (newSort: PostSortBy) => {
    setSortBy(newSort);
    setCurrentPage(1);
    setPosts([]);
  };

  return (
    <div className="min-h-screen bg-base-200">
      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Content - Posts Feed */}
          <div className="lg:col-span-8 space-y-6">
            {/* Header with Create Button */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-base-content mb-1">Discussion Feed</h1>
                <p className="text-sm text-base-content/60">Explore ideas and join conversations</p>
              </div>
              {isAuthenticated && (
                <button
                  onClick={() => router.push('/create-post')}
                  className="btn btn-primary gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 4v16m8-8H4"
                    />
                  </svg>
                  <span className="hidden sm:inline">Create Post</span>
                  <span className="sm:hidden">New</span>
                </button>
              )}
            </div>

            {/* Filter Card */}
            <div className="card bg-base-100 shadow-md border border-base-300 p-4">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => handleSortChange('popularity')}
                    className={`btn btn-sm gap-2 ${
                      sortBy === 'popularity' ? 'btn-primary' : 'btn-ghost'
                    }`}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                      />
                    </svg>
                    Popular
                  </button>
                  <button
                    onClick={() => handleSortChange('newest')}
                    className={`btn btn-sm gap-2 ${
                      sortBy === 'newest' ? 'btn-primary' : 'btn-ghost'
                    }`}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    Recent
                  </button>
                  <button
                    onClick={() => handleSortChange('trending')}
                    className={`btn btn-sm gap-2 ${
                      sortBy === 'trending' ? 'btn-primary' : 'btn-ghost'
                    }`}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    </svg>
                    Trending
                  </button>
                </div>
              </div>
            </div>

            {/* Posts List */}
            {isLoading && posts.length === 0 ? (
              <div className="card bg-base-100 shadow-md border border-base-300 p-12">
                <div className="flex flex-col items-center justify-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mb-4"></div>
                  <p className="text-base-content/60">Loading posts...</p>
                </div>
              </div>
            ) : posts.length === 0 ? (
              <div className="card bg-base-100 shadow-md border border-base-300 p-12">
                <div className="flex flex-col items-center justify-center text-center">
                  <svg
                    className="w-16 h-16 text-base-content/30 mb-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                  <p className="text-base-content text-lg font-semibold mb-2">No posts found</p>
                  <p className="text-base-content/60 text-sm">Be the first to create a post!</p>
                </div>
              </div>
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
                      Page {currentPage} of {totalPages}
                    </p>
                  )}

                  {hasMore && (
                    <button
                      onClick={handleLoadMore}
                      disabled={isLoading}
                      className="btn btn-outline btn-wide"
                    >
                      {isLoading ? (
                        <span className="flex items-center gap-2">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary"></div>
                          Loading...
                        </span>
                      ) : (
                        <>
                          <svg
                            className="w-5 h-5"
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
                          Load More Posts
                        </>
                      )}
                    </button>
                  )}
                </div>
              </>
            )}
          </div>

          {/* Right Sidebar - Explore (Hidden on mobile) */}
          <div className="hidden lg:block lg:col-span-4">
            <TopPosts posts={topLikedPosts} isLoading={isLoadingTopPosts} />
          </div>
        </div>
      </div>
    </div>
  );
}