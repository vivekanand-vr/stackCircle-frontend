/**
 * All Posts Page - System User Post Management
 * Advanced post management with filtering, sorting, and search
 * Protected route - requires system user (isSystem = true)
 */

'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { ChevronDown, FileText, Trash2, Filter, Search, X } from 'lucide-react';
import PostCard from '@/components/posts/PostCard';
import PageHeader from '@/components/layout/PageHeader';
import { PostsListSkeleton } from '@/components/shimmer/PostCardSkeleton';
import Empty from '@/components/Empty';
import { useAuth } from '@/lib/context/AuthContext';
import { useAllPosts } from '@/hooks/useAllPosts';
import { PostDropdown } from '@/components/posts/PostDropdown';
import { ConfirmationModal } from '@/components/ConfirmationModal';
import PostFilterModal from '@/components/posts/PostFilterModal';
import { PostService } from '@/lib/api/services/post.service';
import { toast } from '@/lib/utils/toast';
import type { PostSortBy } from '@/lib/types/common.types';

const SORT_OPTIONS: { value: PostSortBy; label: string }[] = [
  { value: 'newest', label: 'Newest' },
  { value: 'oldest', label: 'Oldest' },
  { value: 'most_liked', label: 'Most Liked' },
  { value: 'most_commented', label: 'Most Commented' },
  { value: 'popularity', label: 'Popular' },
  { value: 'trending', label: 'Trending' },
];

export default function AllPostsPage() {
  const router = useRouter();
  const { user, isLoading: isAuthLoading } = useAuth();
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const [deletePostId, setDeletePostId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);

  const {
    posts,
    isLoading,
    sortBy,
    currentPage,
    totalPages,
    total,
    hasMore,
    searchTerm,
    filters,
    handleLoadMore,
    handleSortChange,
    handleSearchChange,
    handleFilterChange,
    clearFilters,
    hasActiveFilters,
  } = useAllPosts();

  // Redirect if not system user
  // TODO: Consider showing a 403 Forbidden page instead of redirecting to feed
  useEffect(() => {
    if (!isAuthLoading && (!user || !user.isSystem)) {
      toast.error('Access Denied', 'This page is only accessible to system users');
      router.push('/feed');
    }
  }, [user, isAuthLoading, router]);

  // Don't render anything until auth is loaded
  if (isAuthLoading || !user || !user.isSystem) {
    return null;
  }

  const handleEditPost = (postId: string) => {
    router.push(`/edit-post/${postId}`);
  };

  const handleDeleteClick = (postId: string) => {
    setOpenDropdownId(null);
    setDeletePostId(postId);
  };

  const handleConfirmDelete = async () => {
    if (!deletePostId) return;

    setIsDeleting(true);
    try {
      await PostService.deletePost(deletePostId);
      toast.success('Post deleted', 'Post has been deleted successfully');
      setDeletePostId(null);
      // Refresh by reloading
      window.location.reload();
    } catch (error: any) {
      console.error('Failed to delete post:', error);
      toast.error('Delete failed', error.message || 'Failed to delete post. Please try again.');
    } finally {
      setIsDeleting(false);
    }
  };

  const handleCancelDelete = () => {
    setDeletePostId(null);
  };

  const activeFilterCount = () => {
    let count = 0;
    if (filters.tags && filters.tags.length > 0) count += filters.tags.length;
    if (filters.authorId) count += 1;
    if (filters.type) count += 1;
    return count;
  };

  return (
    <>
      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="space-y-6">
          {/* Header */}
          <PageHeader
            title="All Posts"
            backTitle="Back to feed"
            subtitle={`Manage all posts in the system. Total posts: ${total}`}
          />

          {/* Search and Filter Bar */}
          <div className="card bg-base-100 shadow-md border border-base-300 rounded-xl p-4">
            <div className="flex flex-row gap-3">
              {/* Search Input */}
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-base-content/50" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  placeholder="Search posts..."
                  className="w-full pl-10 pr-10 py-2.5 bg-base-200 text-base-content rounded-lg border border-base-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
                />
                {searchTerm && (
                  <Button
                    onClick={() => handleSearchChange('')}
                    variant="ghost"
                    size="icon"
                    className="absolute right-3 top-1/2 -translate-y-1/2"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                )}
              </div>

              {/* Filter Button */}
              <Button
                onClick={() => setIsFilterModalOpen(true)}
                variant={activeFilterCount() > 0 ? 'primary' : 'outline'}
                className="gap-2 relative shrink-0"
              >
                <Filter className="w-4 h-4" />
                <span className="hidden sm:inline">Filters</span>
                {activeFilterCount() > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-error text-primary-content rounded-full text-xs flex items-center justify-center">
                    {activeFilterCount()}
                  </span>
                )}
              </Button>
            </div>

            {/* Sort Options */}
            <div className="flex items-center gap-2 py-4 overflow-x-auto">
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

            {/* Active Filters Display */}
            {hasActiveFilters() && (
              <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-base-300">
                {filters.tags?.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 px-2 py-1 bg-primary/10 text-primary text-xs rounded-md"
                  >
                    #{tag}
                    <button
                      onClick={() =>
                        handleFilterChange({
                          tags: filters.tags?.filter((t) => t !== tag),
                        })
                      }
                      className="hover:text-primary/70"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
                {filters.type && (
                  <span className="inline-flex items-center gap-1 px-2 py-1 bg-accent/10 text-accent text-xs rounded-md">
                    Type: {filters.type}
                    <button
                      onClick={() => handleFilterChange({ type: undefined })}
                      className="hover:text-accent/70"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Posts List */}
          {isLoading && posts.length === 0 ? (
            <PostsListSkeleton />
          ) : posts.length === 0 ? (
            <Empty
              icon={FileText}
              title={hasActiveFilters() ? 'No posts match your filters' : 'No posts found'}
              subtitle={
                hasActiveFilters()
                  ? 'Try adjusting your filters or search terms'
                  : 'No posts have been created yet'
              }
            />
          ) : (
            <>
              {/* Posts List */}
              <div className="space-y-4">
                {posts.map((post) => (
                  <div key={post.id} className="relative">
                    <PostCard
                      {...post}
                      showMenu={true} // System users can manage all posts
                      onMenuClick={() => {
                        setOpenDropdownId(openDropdownId === post.id ? null : post.id);
                      }}
                    />
                    {openDropdownId === post.id && (
                      <div className="absolute top-4 right-4 z-10">
                        <PostDropdown
                          isOpen={true}
                          onClose={() => setOpenDropdownId(null)}
                          onEdit={() => handleEditPost(post.id)}
                          onDelete={() => handleDeleteClick(post.id)}
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Pagination Info & Load More */}
              <div className="flex flex-col items-center gap-4 pt-4">
                {totalPages > 0 && (
                  <p className="text-base-content/60 text-sm">
                    Showing page {currentPage} of {totalPages} ({total} total posts)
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

      {/* Filter Modal */}
      <PostFilterModal
        isOpen={isFilterModalOpen}
        onClose={() => setIsFilterModalOpen(false)}
        onApply={handleFilterChange}
        currentFilters={filters}
      />

      {/* Delete Confirmation Modal */}
      <ConfirmationModal
        isOpen={deletePostId !== null}
        onClose={handleCancelDelete}
        onConfirm={handleConfirmDelete}
        title="Delete Post"
        description="Are you sure you want to delete this post? This action cannot be undone and all associated comments will also be removed."
        confirmText="Delete Post"
        cancelText="Cancel"
        variant="danger"
        icon={<Trash2 className="w-4 h-4" />}
        isLoading={isDeleting}
      />
    </>
  );
}
