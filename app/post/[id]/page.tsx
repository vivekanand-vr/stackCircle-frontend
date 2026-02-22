/**
 * Post Detail Page
 * Displays a single post with all its comments and interactions
 */

'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { formatDistanceToNow } from 'date-fns';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import Navbar from '@/components/layout/Navbar';
import Comment from '@/components/posts/Comment';
import { PostService } from '@/lib/api/services/post.service';
import { CommentService } from '@/lib/api/services/comment.service';
import { useAuth } from '@/lib/context/AuthContext';
import { API_CONFIG } from '@/config/env';
import type { Post } from '@/lib/types/post.types';
import type { Comment as CommentType } from '@/lib/types/post.types';

// Helper function to get full image URL
const getImageUrl = (imagePath: string | null | undefined): string | null => {
  if (!imagePath) return null;
  // If already a full URL, return as is
  if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
    return imagePath;
  }
  // Remove /api from BASE_URL and append the image path
  const baseUrl = API_CONFIG.BASE_URL.replace('/api', '');
  return `${baseUrl}${imagePath}`;
};

interface CommentData {
  id: string;
  content: string;
  author: {
    id: string;
    username: string;
    profileImage?: string;
    reputation?: number;
  };
  likeCount: number;
  dislikeCount: number;
  createdAt: string;
  isAccepted?: boolean;
  replies?: CommentData[];
}

export default function PostDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { user, isAuthenticated } = useAuth();
  const [post, setPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<CommentType[]>([]);
  const [newComment, setNewComment] = useState('');
  const [sortBy, setSortBy] = useState<'best' | 'newest' | 'oldest'>('best');
  const [userVote, setUserVote] = useState<'up' | 'down' | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch post and comments
  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const postId = params.id as string;

        // Fetch post
        const postData = await PostService.getPostById(postId);
        setPost(postData);

        // Fetch comments
        const commentsData = await CommentService.getCommentsByPost(postId);
        setComments(commentsData);
      } catch (error: any) {
        console.error('Failed to fetch post:', error);
        alert(error.message || 'Failed to load post');
        router.push('/');
      } finally {
        setIsLoading(false);
      }
    };

    if (params.id) {
      fetchData();
    }
  }, [params.id, router]);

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
  const score = post.likeCount - post.dislikeCount;

  // Transform Comment to CommentData for UI
  const transformComment = (comment: CommentType): CommentData | null => {
    if (!comment.author) return null;

    return {
      id: comment.id,
      content: comment.content,
      author: {
        id: comment.author.id,
        username: comment.author.username,
        profileImage: comment.author.profileImage || undefined,
        reputation: comment.author.reputation,
      },
      likeCount: comment.likeCount,
      dislikeCount: comment.dislikeCount,
      createdAt: comment.createdAt,
      replies: comment.replies?.map(transformComment).filter((r): r is CommentData => r !== null),
    };
  };

  const handleVote = async (type: 'up' | 'down') => {
    if (!isAuthenticated || !user) {
      alert('Please login to vote');
      router.push('/login');
      return;
    }

    try {
      if (userVote === type) {
        // Remove reaction
        await PostService.removeReaction(post.id, user.id);
        setUserVote(null);
        // Update local state
        setPost({
          ...post,
          likeCount: type === 'up' ? post.likeCount - 1 : post.likeCount,
          dislikeCount: type === 'down' ? post.dislikeCount - 1 : post.dislikeCount,
        });
      } else {
        // Add or change reaction
        await PostService.reactToPost(post.id, type === 'up' ? 'LIKE' : 'DISLIKE', user.id);
        const prevVote = userVote;
        setUserVote(type);
        // Update local state
        setPost({
          ...post,
          likeCount:
            type === 'up'
              ? post.likeCount + 1
              : prevVote === 'up'
                ? post.likeCount - 1
                : post.likeCount,
          dislikeCount:
            type === 'down'
              ? post.dislikeCount + 1
              : prevVote === 'down'
                ? post.dislikeCount - 1
                : post.dislikeCount,
        });
      }
    } catch (error: any) {
      console.error('Failed to vote:', error);
      alert(error.message || 'Failed to vote');
    }
  };

  const handleCommentSubmit = async () => {
    if (!isAuthenticated || !user) {
      alert('Please login to comment');
      router.push('/login');
      return;
    }

    if (!newComment.trim()) {
      return;
    }

    try {
      setIsSubmitting(true);
      const comment = await CommentService.createComment({
        content: newComment,
        postId: post.id,
        authorId: user.id,
      });

      setComments([...comments, comment]);
      setNewComment('');

      // Update comment count
      setPost({
        ...post,
        commentCount: post.commentCount + 1,
      });
    } catch (error: any) {
      console.error('Failed to post comment:', error);
      alert(error.message || 'Failed to post comment');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReply = async (commentId: string, content: string) => {
    if (!isAuthenticated || !user) {
      alert('Please login to reply');
      router.push('/login');
      return;
    }

    try {
      const reply = await CommentService.createComment({
        content,
        postId: post.id,
        authorId: user.id,
        parentId: commentId,
      });

      // Refresh comments to show the new reply
      const updatedComments = await CommentService.getCommentsByPost(post.id);
      setComments(updatedComments);
    } catch (error: any) {
      console.error('Failed to post reply:', error);
      alert(error.message || 'Failed to post reply');
    }
  };

  const handleCommentVote = async (commentId: string, type: 'up' | 'down') => {
    if (!isAuthenticated || !user) {
      alert('Please login to vote');
      router.push('/login');
      return;
    }

    try {
      await CommentService.reactToComment(commentId, type === 'up' ? 'LIKE' : 'DISLIKE', user.id);

      // Refresh comments to show updated votes
      const updatedComments = await CommentService.getCommentsByPost(post.id);
      setComments(updatedComments);
    } catch (error: any) {
      console.error('Failed to vote on comment:', error);
      alert(error.message || 'Failed to vote on comment');
    }
  };

  return (
    <div className="min-h-screen bg-base-200">
      <Navbar />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-base-content/60 hover:text-base-content mb-6 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to feed
        </button>

        {/* Post Card */}
        <div className="card bg-base-100 shadow-md border border-base-300 p-4 sm:p-6 mb-6">
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Vote Section */}
            <div className="flex sm:flex-col flex-row items-center gap-2 sm:gap-2">
              <button
                onClick={() => handleVote('up')}
                className={`p-2 rounded-lg hover:bg-base-200 transition-colors ${
                  userVote === 'up' ? 'text-primary bg-base-200' : 'text-base-content/60'
                }`}
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 4l-8 8h5v8h6v-8h5z" />
                </svg>
              </button>
              <span
                className={`text-lg font-bold ${
                  score > 0 ? 'text-primary' : score < 0 ? 'text-error' : 'text-base-content/70'
                }`}
              >
                {score}
              </span>
              <button
                onClick={() => handleVote('down')}
                className={`p-2 rounded-lg hover:bg-base-200 transition-colors ${
                  userVote === 'down' ? 'text-error bg-base-200' : 'text-base-content/60'
                }`}
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 20l8-8h-5V4H9v8H4z" />
                </svg>
              </button>
            </div>

            {/* Post Content */}
            <div className="flex-1 min-w-0">
              {/* Type Badge */}
              <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full mb-3">
                {post.type}
              </span>

              {/* Title */}
              <h1 className="text-xl sm:text-2xl font-bold text-base-content mb-4 wrap-break-word">
                {post.title}
              </h1>

              {/* Author Info */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center text-base-content font-semibold">
                  {getImageUrl(post.author.profileImage) ? (
                    <img
                      src={getImageUrl(post.author.profileImage)!}
                      alt={post.author.username}
                      className="w-full h-full rounded-full object-cover"
                    />
                  ) : (
                    <span>{post.author.username[0].toUpperCase()}</span>
                  )}
                </div>
                <div>
                  <div className="text-primary hover:text-primary/80 font-medium cursor-pointer">
                    {post.author.username}
                  </div>
                  <div className="text-base-content/60 text-sm">
                    {post.author.reputation} reputation • {timeAgo}
                  </div>
                </div>
              </div>

              {/* Post Content */}
              <div
                className="text-base-content/80 mb-4 prose prose-invert prose-purple max-w-full wrap-break-word whitespace-pre-wrap"
                style={{ wordBreak: 'break-word', overflowWrap: 'anywhere' }}
              >
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.content}</ReactMarkdown>
              </div>

              {/* Tags */}
              {post.tags && post.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {post.tags.map((tagObj) => (
                    <span
                      key={tagObj.tagId}
                      className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-md hover:bg-primary/20 transition-colors cursor-pointer"
                    >
                      #{tagObj.tag.name}
                    </span>
                  ))}
                </div>
              )}

              {/* Stats */}
              <div className="flex items-center gap-4 text-sm text-base-content/60 pt-4 border-t border-base-300">
                <div className="flex items-center gap-1.5">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                    />
                  </svg>
                  <span>{post.viewCount} views</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z"
                    />
                  </svg>
                  <span>{comments.length} comments</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Answer/Comment Section */}
        <div className="card bg-base-100 shadow-md border border-base-300 p-4 sm:p-6">
          <h2 className="text-lg sm:text-xl font-bold text-base-content mb-4">
            {comments.length} {post.type === 'QUESTION' ? 'Answers' : 'Comments'}
          </h2>

          {/* Sort Options */}
          <div className="flex items-center gap-2 sm:gap-3 mb-6 pb-4 border-b border-base-300 overflow-x-auto">
            {(['best', 'newest', 'oldest'] as const).map((sort) => (
              <button
                key={sort}
                onClick={() => setSortBy(sort)}
                className={`px-3 sm:px-4 py-2 rounded-lg text-sm font-medium transition-all capitalize whitespace-nowrap ${
                  sortBy === sort ? 'btn-primary' : 'btn-ghost'
                }`}
              >
                {sort}
              </button>
            ))}
          </div>

          {/* Add Comment */}
          <div className="mb-6">
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder={`Write your ${post.type === 'QUESTION' ? 'answer' : 'comment'}...`}
              rows={4}
              className="w-full px-4 py-3 bg-base-200 text-base-content rounded-lg border border-base-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none placeholder:text-base-content/50"
            />
            <div className="flex justify-end gap-3 mt-3">
              <button
                onClick={handleCommentSubmit}
                disabled={isSubmitting || !newComment.trim()}
                className="btn btn-primary"
              >
                {isSubmitting
                  ? 'Posting...'
                  : `Post ${post.type === 'QUESTION' ? 'Answer' : 'Comment'}`}
              </button>
            </div>
          </div>

          {/* Comments List */}
          <div className="space-y-6">
            {comments
              .map(transformComment)
              .filter((comment): comment is CommentData => comment !== null)
              .map((comment) => (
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
                  onReply={handleReply}
                  onVote={handleCommentVote}
                />
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
