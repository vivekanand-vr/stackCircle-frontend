/**
 * Home Page - Main Discussion Feed
 * Displays posts with filtering and sorting options
 */

'use client';

import { useAuth } from '@/lib/context/AuthContext';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { ChevronDown, Plus } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import TopPosts from '@/components/TopPosts';
import PostCard from '@/components/posts/PostCard';
import PageHeader from '@/components/PageHeader';
import SortFilter from '@/components/home/SortFilter';
import { useHomeFeed } from '@/hooks';

export default function HomePage() {
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const {
    posts,
    isLoading,
    sortBy,
    currentPage,
    totalPages,
    hasMore,
    topLikedPosts,
    isLoadingTopPosts,
    searchTerm,
    handleLoadMore,
    handleSortChange,
    handleSearchChange,
  } = useHomeFeed();

  return (
    <div className="min-h-screen bg-base-200">
      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Content - Posts Feed */}
          <div className="lg:col-span-8 space-y-6">
            {/* Header with Create Button */}
            <PageHeader title="Discussion Feed" subtitle="Explore ideas and join conversations">
              {isAuthenticated && (
                <Button
                  onClick={() => router.push('/create-post')}
                  variant="primary"
                  className="gap-2"
                >
                  <Plus className="w-5 h-5" />
                  <span className="hidden sm:inline">Create Post</span>
                  <span className="sm:hidden">New</span>
                </Button>
              )}
            </PageHeader>

            {/* Filter Card */}
            <SortFilter
              currentSort={sortBy}
              searchTerm={searchTerm}
              onSortChange={handleSortChange}
              onSearchChange={handleSearchChange}
            />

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
                    <Button
                      onClick={handleLoadMore}
                      disabled={isLoading}
                      variant="outline"
                      className="w-full sm:w-auto gap-2"
                      loading={isLoading}
                    >
                      <ChevronDown className="w-5 h-5" />
                      Load More Posts
                    </Button>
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