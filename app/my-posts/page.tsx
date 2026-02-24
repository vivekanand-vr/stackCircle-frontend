/**
 * My Posts Page - Shows all posts created by the logged in user
 * Displays posts with pagination and post management options
 */

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/context/AuthContext';
import { Button } from '@/components/ui/Button';
import { ChevronDown, Plus, FileText, Trash2 } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import PostCard from '@/components/posts/PostCard';
import PageHeader from '@/components/PageHeader';
import { PostsListSkeleton } from '@/components/shimmer/PostCardSkeleton';
import Empty from '@/components/Empty';
import { useMyPosts } from '@/hooks';
import { PostDropdown } from '@/components/posts/PostDropdown';
import { ConfirmationModal } from '@/components/ui/ConfirmationModal';

export default function MyPostsPage() {
  const router = useRouter();
  const { isAuthenticated, user } = useAuth();
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const [deletePostId, setDeletePostId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const {
    posts,
    isLoading,
    currentPage,
    totalPages,
    total,
    hasMore,
    handleLoadMore,
    handleDeletePost,
    refreshPosts,
  } = useMyPosts();

  // Redirect if not authenticated
  if (!isAuthenticated) {
    router.push('/login');
    return null;
  }

  const handleEditPost = (postId: string) => {
    router.push(`/edit-post/${postId}`);
  };

  const handleDeleteClick = (postId: string) => {
    setDeletePostId(postId);
  };

  const handleConfirmDelete = async () => {
    if (!deletePostId) return;

    setIsDeleting(true);
    try {
      await handleDeletePost(deletePostId);
      setDeletePostId(null);
    } catch (error) {
      console.error('Failed to delete post:', error);
      alert('Failed to delete post. Please try again.');
    } finally {
      setIsDeleting(false);
    }
  };

  const handleCancelDelete = () => {
    setDeletePostId(null);
  };

  return (
    <div className="min-h-screen bg-base-200">
      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="space-y-6">
          {/* Header with Create Button */}
          <PageHeader
            title="My Posts"
            subtitle={`${total} ${total === 1 ? 'post' : 'posts'} created`}
          >
            <Button onClick={() => router.push('/create-post')} variant="primary" className="gap-2">
              <Plus className="w-5 h-5" />
              <span className="hidden sm:inline">Create Post</span>
              <span className="sm:hidden">New</span>
            </Button>
          </PageHeader>

          {/* Posts List */}
          {isLoading && posts.length === 0 ? (
            <PostsListSkeleton />
          ) : posts.length === 0 ? (
            <Empty
              icon={FileText}
              title="No posts yet"
              subtitle="Create your first post to get started!"
            />
          ) : (
            <>
              {/* Posts List */}
              <div className="space-y-4">
                {posts.map((post) => (
                  <div key={post.id} className="relative">
                    <PostCard
                      {...post}
                      onMenuClick={() => {
                        setOpenDropdownId(openDropdownId === post.id ? null : post.id);
                      }}
                      showMenu={true}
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
                    Page {currentPage} of {totalPages}
                  </p>
                )}

                {hasMore && (
                  <Button
                    onClick={handleLoadMore}
                    variant="outline"
                    disabled={isLoading}
                    className="gap-2"
                  >
                    {isLoading ? 'Loading...' : 'Load More'}
                    <ChevronDown className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </>
          )}
        </div>
      </div>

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
    </div>
  );
}
