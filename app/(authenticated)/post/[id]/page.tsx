/**
 * Post Detail Page
 * Displays a single post with all its comments and interactions
 */

'use client';

import { useParams } from 'next/navigation';
import { formatDistanceToNow } from 'date-fns';
import PageHeader from '@/components/layout/PageHeader';
import PostDetails from '@/components/posts/PostDetails';
import CommentsSection from '@/components/posts/CommentsSection';
import PostDetailsSkeleton from '@/components/shimmer/PostDetailsSkeleton';
import CommentsSectionSkeleton from '@/components/shimmer/CommentsSectionSkeleton';
import { usePostDetail } from '@/hooks/posts/usePostDetail';
import { usePostComments } from '@/hooks/posts/usePostComments';
import { calculateScore } from '@/lib/utils/helpers';

export default function PostDetailPage() {
  const params = useParams();
  const postId = params.id as string;

  const { post, userVote, handleVote } = usePostDetail(postId);

  const {
    comments,
    newComment,
    sortBy,
    isLoading: isCommentsLoading,
    isSubmitting,
    setNewComment,
    setSortBy,
    handleCommentSubmit,
    handleReply,
    handleCommentVote,
    handleCommentDelete,
    handleCommentEdit,
  } = usePostComments(postId);

  if (!post) {
    return (
      <div className="max-w-6xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6">
        <PostDetailsSkeleton />
        <CommentsSectionSkeleton />
      </div>
    );
  }

  const timeAgo = formatDistanceToNow(new Date(post.createdAt), { addSuffix: true });
  const score = calculateScore(post.likeCount, post.dislikeCount);

  return (
    <>
      <div className="max-w-6xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6">
        {/* Page Header */}
        <div className="mb-4 sm:mb-6">
          <PageHeader
            title={post.title}
            subtitle={`Posted by ${post.author?.username || 'Unknown'} • ${timeAgo}`}
            backTitle="Back to feed"
            backRoute="/feed"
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
          isSubmitting={isSubmitting || isCommentsLoading}
          onNewCommentChange={setNewComment}
          onSortChange={setSortBy}
          onCommentSubmit={handleCommentSubmit}
          onReply={handleReply}
          onVote={handleCommentVote}
          onDelete={handleCommentDelete}
          onEdit={handleCommentEdit}
        />
      </div>
    </>
  );
}
