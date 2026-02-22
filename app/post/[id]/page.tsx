/**
 * Post Detail Page
 * Displays a single post with all its comments and interactions
 */

'use client';

import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import { formatDistanceToNow } from 'date-fns';
import Navbar from '@/components/layout/Navbar';
import PostDetails from '@/components/posts/PostDetails';
import CommentsSection from '@/components/posts/CommentsSection';
import { usePostDetail } from '@/hooks/usePostDetail';
import { calculateScore } from '@/lib/utils/helpers';
import { GoBack } from '@/components/layout/GoBack';

export default function PostDetailPage() {
  const params = useParams();
  const router = useRouter();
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
  } = usePostDetail(postId);

  if (isLoading || !post) {
    return (
      <div className="min-h-screen bg-base-200">
        <Navbar />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        </div>
      </div>
    );
  }

  const timeAgo = formatDistanceToNow(new Date(post.createdAt), { addSuffix: true });
  const score = calculateScore(post.likeCount, post.dislikeCount);

  return (
    <div className="min-h-screen bg-base-200">
      <Navbar />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Back Button */}
        <GoBack />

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
        />
      </div>
    </div>
  );
}
