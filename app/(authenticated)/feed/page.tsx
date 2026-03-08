/**
 * Feed Page - Main Discussion Feed
 * Displays posts with filtering and sorting options
 * Protected route - requires authentication
 */

'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Button } from '@/components/ui/Button';
import { ChevronDown, Plus, FileText } from 'lucide-react';
import TopPosts from '@/components/TopPosts';
import UserBadges from '@/components/UserBadges';
import PostCard from '@/components/posts/PostCard';
import PageHeader from '@/components/layout/PageHeader';
import SortFilter from '@/components/feed/SortFilter';
import { PostsListSkeleton } from '@/components/shimmer/PostCardSkeleton';
import Empty from '@/components/Empty';
import { GuidedTour } from '@/components/feed/GuidedTour';
import { useHomeFeed, useTour } from '@/hooks';
import { useAuth } from '@/lib/context/AuthContext';
import { getFilteredTourSteps } from '@/lib/utils/helpers';
import { feedTourSteps } from '@/lib/constants/tour';

export default function FeedPage() {
  const router = useRouter();
  const { user } = useAuth();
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

  const {
    isTourActive,
    hasCompletedTour,
    startTour,
    completeTour,
    skipTour,
    resetTour,
    isMobile,
    continueTour,
  } = useTour();

  // Filter tour steps based on screen size
  const activeTourSteps = getFilteredTourSteps(feedTourSteps, isMobile);

  // Auto-start tour for new users after page loads
  useEffect(() => {
    if (!hasCompletedTour && !isLoading && posts.length > 0) {
      // Small delay to ensure all elements are rendered
      const timer = setTimeout(() => {
        startTour();
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [hasCompletedTour, isLoading, posts.length, startTour]);

  // Handle tour completion - navigate to create-post page
  const handleTourComplete = () => {
    continueTour(); // Set flag to continue tour on next page
    router.push('/create-post');
  };

  return (
    <>
      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Content - Posts Feed */}
          <div className="lg:col-span-8 space-y-6">
            {/* Header with Create Button */}
            <div data-tour="page-header" className={isTourActive ? 'p-2' : 'p-0'}>
              <PageHeader title="Discussion Feed" subtitle="Explore ideas and join conversations">
                <Button
                  onClick={() => router.push('/create-post')}
                  variant="primary"
                  className="gap-2 shadow-lg hover:shadow-xl transition-shadow"
                  aria-label="Create new post"
                  data-tour="create-post-button"
                >
                  <Plus className="w-5 h-5" />
                  <span className="hidden sm:inline">Create Post</span>
                  <span className="sm:hidden">New</span>
                </Button>
              </PageHeader>
            </div>

            {/* Filter Card */}
            <div data-tour="search-filter">
              <SortFilter
                currentSort={sortBy}
                searchTerm={searchTerm}
                onSortChange={handleSortChange}
                onSearchChange={handleSearchChange}
              />
            </div>

            {/* Posts List */}
            {isLoading && posts.length === 0 ? (
              <PostsListSkeleton />
            ) : posts.length === 0 ? (
              <Empty
                icon={FileText}
                title={searchTerm ? 'No posts match your search' : 'No posts found'}
                subtitle={
                  searchTerm ? 'Try adjusting your search terms' : 'Be the first to create a post!'
                }
              />
            ) : (
              <>
                {/* Posts List */}
                <div
                  className="space-y-4"
                  data-tour="posts-feed"
                  role="feed"
                  aria-label="Discussion feed"
                >
                  {posts.map((post) => (
                    <PostCard key={post.id} {...post} />
                  ))}
                </div>

                {/* Pagination Info & Load More */}
                <div className="flex flex-col items-center gap-4 pt-4">
                  {totalPages > 0 && (
                    <p className="text-base-content/60 text-sm">
                      Showing page {currentPage} of {totalPages}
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
                      {!isLoading && <ChevronDown className="w-5 h-5" />}
                      {isLoading ? 'Loading...' : 'Load More Posts'}
                    </Button>
                  )}
                </div>
              </>
            )}
          </div>

          {/* Right Sidebar - Explore (Hidden on mobile) */}
          <div className="hidden lg:block lg:col-span-4" data-tour="trending-sidebar">
            {user?.badges && user.badges.length > 0 && (
              <UserBadges badges={user.badges} username={user.username} data-tour="user-badges" />
            )}
            <TopPosts posts={topLikedPosts} isLoading={isLoadingTopPosts} data-tour="top-posts" />
          </div>
        </div>
      </div>

      {/* Guided Tour */}
      <GuidedTour
        steps={activeTourSteps}
        isActive={isTourActive}
        onComplete={handleTourComplete}
        onSkip={skipTour}
      />
    </>
  );
}
