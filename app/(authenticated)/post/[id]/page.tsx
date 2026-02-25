/**
 * Post Detail Page
 * Displays a single post with all its comments and interactions
 */

'use client';

import { useParams } from 'next/navigation';
import { formatDistanceToNow } from 'date-fns';
import Navbar from '@/components/layout/Navbar';
import PageHeader from '@/components/layout/PageHeader';
import PostDetails from '@/components/posts/PostDetails';
import CommentsSection from '@/components/posts/CommentsSection';
import PostDetailsSkeleton from '@/components/shimmer/PostDetailsSkeleton';
import CommentsSectionSkeleton from '@/components/shimmer/CommentsSectionSkeleton';
import { usePostDetail } from '@/hooks/usePostDetail';
import { calculateScore } from '@/lib/utils/helpers';

export default function PostDetailPage() {
  const params = useParams();
  const postId = params.id as string;

  const {
    post,
    comments,
    newComment,
    sortBy,
    userVote,
    isLoading,
    isSubmitting,
    setNewComment,
    setSortBy,
    handleVote,
    handleCommentSubmit,
    handleReply,
    handleCommentVote,
    handleCommentDelete,
    handleCommentEdit,
  } = usePostDetail(postId);

  if (isLoading || !post) {
    return (
      <div className="min-h-screen bg-base-200">
        <Navbar />
        <div className="max-w-6xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6">
          <PostDetailsSkeleton />
          <CommentsSectionSkeleton />
        </div>
      </div>
    );
  }

  const timeAgo = formatDistanceToNow(new Date(post.createdAt), { addSuffix: true });
  const score = calculateScore(post.likeCount, post.dislikeCount);

  return (
    <div className="min-h-screen bg-base-200">
      <Navbar />

      <div className="max-w-6xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6">
        {/* Page Header */}
        <div className="mb-4 sm:mb-6">
          <PageHeader
            title={post.title}
            subtitle={`Posted by ${post.author?.username || 'Unknown'} • ${timeAgo}`}
            backTitle="Back to feed"
          />
        </div>

        {/* Post Card */}
        <PostDetails
          post={post}
          score={score}
          timeAgo={timeAgo}
          userVote={userVote}
          commentsCount={comments.length}
          onVote={handleVote}
        />

        {/* Answer/Comment Section */}
        <CommentsSection
          comments={comments}
          commentsCount={comments.length}
          postType={post.type}
          newComment={newComment}
          sortBy={sortBy}
          isSubmitting={isSubmitting}
          onNewCommentChange={setNewComment}
          onSortChange={setSortBy}
          onCommentSubmit={handleCommentSubmit}
          onReply={handleReply}
          onVote={handleCommentVote}
          onDelete={handleCommentDelete}
          onEdit={handleCommentEdit}
        />
      </div>
    </div>
  );
}
