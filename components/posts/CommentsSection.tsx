'use client';

import React from 'react';
import { Button } from '@/components/ui/Button';
import Comment from '@/components/posts/Comment';
import type { CommentData } from '@/hooks/usePostDetail';
import type { SortOption } from '@/hooks/usePostDetail';
import type { PostType } from '@/lib/types/post.types';

interface CommentsSectionProps {
  comments: CommentData[];
  commentsCount: number;
  postType: PostType;
  newComment: string;
  sortBy: SortOption;
  isSubmitting: boolean;
  onNewCommentChange: (value: string) => void;
  onSortChange: (sort: SortOption) => void;
  onCommentSubmit: () => void;
  onReply: (commentId: string, content: string) => void;
  onVote: (commentId: string, type: 'up' | 'down') => void;
  onDelete: (commentId: string) => void;
  onEdit: (commentId: string, content: string) => void;
}

export default function CommentsSection({
  comments,
  commentsCount,
  postType,
  newComment,
  sortBy,
  isSubmitting,
  onNewCommentChange,
  onSortChange,
  onCommentSubmit,
  onReply,
  onVote,
  onDelete,
  onEdit,
}: CommentsSectionProps) {
  return (
    <div className="card bg-base-100 shadow-md border border-base-300 p-4 sm:p-6 rounded-2xl">
      <h2 className="text-lg sm:text-xl font-bold text-base-content mb-4">
        {commentsCount} {postType === 'QUESTION' ? 'Answers' : 'Comments'}
      </h2>

      {/* Sort Options */}
      <div className="flex items-center gap-2 sm:gap-3 mb-6 pb-4 border-b border-base-300 overflow-x-auto">
        {(['best', 'newest', 'oldest'] as const).map((sort) => (
          <Button
            key={sort}
            onClick={() => onSortChange(sort)}
            variant={sortBy === sort ? 'primary' : 'ghost'}
            size="sm"
            className="capitalize whitespace-nowrap"
          >
            {sort}
          </Button>
        ))}
      </div>

      {/* Add Comment */}
      <div className="mb-6">
        <textarea
          value={newComment}
          onChange={(e) => onNewCommentChange(e.target.value)}
          placeholder={`Write your ${postType === 'QUESTION' ? 'answer' : 'comment'}...`}
          rows={4}
          className="w-full px-4 py-3 bg-base-200 text-base-content rounded-lg border border-base-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none placeholder:text-base-content/50"
        />
        <div className="flex justify-end gap-3 mt-3">
          <Button
            onClick={onCommentSubmit}
            disabled={isSubmitting || !newComment.trim()}
            variant="primary"
            loading={isSubmitting}
          >
            {isSubmitting ? 'Posting...' : `Post ${postType === 'QUESTION' ? 'Answer' : 'Comment'}`}
          </Button>
        </div>
      </div>

      {/* Comments List */}
      <div className="space-y-6">
        {comments.map((comment) => (
          <Comment
            key={comment.id}
            id={comment.id}
            content={comment.content}
            author={comment.author}
            likeCount={comment.likeCount}
            dislikeCount={comment.dislikeCount}
            createdAt={comment.createdAt}
            isAccepted={comment.isAccepted}
            replies={comment.replies}
            onReply={onReply}
            onVote={onVote}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        ))}
      </div>
    </div>
  );
}
