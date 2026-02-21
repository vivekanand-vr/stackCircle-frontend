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
import TopNavigation from '@/components/layout/TopNavigation';
import Comment from '@/components/posts/Comment';
import { PostService } from '@/lib/api/services/post.service';
import { CommentService } from '@/lib/api/services/comment.service';
import { useAuth } from '@/lib/context/AuthContext';
import type { Post } from '@/lib/types/post.types';
import type { Comment as CommentType } from '@/lib/types/post.types';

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
      <div className="min-h-screen bg-background">
        <TopNavigation />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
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
          likeCount: type === 'up' ? post.likeCount + 1 : (prevVote === 'up' ? post.likeCount - 1 : post.likeCount),
          dislikeCount: type === 'down' ? post.dislikeCount + 1 : (prevVote === 'down' ? post.dislikeCount - 1 : post.dislikeCount),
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
    <div className="min-h-screen bg-background">
      <TopNavigation />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-neutral-400 hover:text-neutral-200 mb-6 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to feed
        </button>

        {/* Post Card */}
        <div className="bg-surface-dark border border-neutral-700 rounded-lg p-6 mb-6">
          <div className="flex gap-4">
            {/* Vote Section */}
            <div className="flex flex-col items-center gap-2">
              <button
                onClick={() => handleVote('up')}
                className={`p-2 rounded-lg hover:bg-neutral-800 transition-colors ${
                  userVote === 'up' ? 'text-primary-400 bg-neutral-800' : 'text-neutral-500'
                }`}
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 4l-8 8h5v8h6v-8h5z" />
                </svg>
              </button>
              <span className={`text-lg font-bold ${
                score > 0 ? 'text-primary-400' : score < 0 ? 'text-error-500' : 'text-neutral-400'
              }`}>
                {score}
              </span>
              <button
                onClick={() => handleVote('down')}
                className={`p-2 rounded-lg hover:bg-neutral-800 transition-colors ${
                  userVote === 'down' ? 'text-error-500 bg-neutral-800' : 'text-neutral-500'
                }`}
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 20l8-8h-5V4H9v8H4z" />
                </svg>
              </button>
            </div>

            {/* Post Content */}
            <div className="flex-1">
              {/* Type Badge */}
              <span className="inline-block px-3 py-1 bg-primary-500/10 text-primary-400 text-xs font-semibold rounded-full mb-3">
                {post.type}
              </span>

              {/* Title */}
              <h1 className="text-2xl font-bold text-white mb-4 wrap-break-word">{post.title}</h1>

              {/* Author Info */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center text-white font-semibold">
                  {post.author.profileImage ? (
                    <img
                      src={post.author.profileImage}
                      alt={post.author.username}
                      className="w-full h-full rounded-full object-cover"
                    />
                  ) : (
                    <span>{post.author.username[0].toUpperCase()}</span>
                  )}
                </div>
                <div>
                  <div className="text-primary-400 hover:text-primary-300 font-medium cursor-pointer">
                    {post.author.username}
                  </div>
                  <div className="text-neutral-500 text-sm">
                    {post.author.reputation} reputation • {timeAgo}
                  </div>
                </div>
              </div>

              {/* Post Content */}
              <div
                className="text-neutral-300 mb-4 prose prose-invert prose-purple max-w-full wrap-break-word whitespace-pre-wrap"
                style={{ wordBreak: 'break-word', overflowWrap: 'anywhere' }}
              >
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {post.content}
                </ReactMarkdown>
              </div>

              {/* Tags */}
              {post.tags && post.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {post.tags.map((tagObj) => (
                    <span
                      key={tagObj.tagId}
                      className="px-3 py-1 bg-neutral-800/50 text-primary-400 text-sm rounded-md hover:bg-neutral-800 transition-colors cursor-pointer"
                    >
                      #{tagObj.tag.name}
                    </span>
                  ))}
                </div>
              )}

              {/* Stats */}
              <div className="flex items-center gap-4 text-sm text-neutral-500 pt-4 border-t border-neutral-800">
                <div className="flex items-center gap-1.5">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  <span>{post.viewCount} views</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                  </svg>
                  <span>{comments.length} comments</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Answer/Comment Section */}
        <div className="bg-surface-dark border border-neutral-700 rounded-lg p-6">
          <h2 className="text-xl font-bold text-white mb-4">
            {comments.length} {post.type === 'QUESTION' ? 'Answers' : 'Comments'}
          </h2>

          {/* Sort Options */}
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-neutral-800">
            {(['best', 'newest', 'oldest'] as const).map((sort) => (
              <button
                key={sort}
                onClick={() => setSortBy(sort)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all capitalize ${
                  sortBy === sort
                    ? 'bg-primary-500 text-white'
                    : 'text-neutral-400 hover:text-neutral-200 hover:bg-neutral-800'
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
              className="w-full px-4 py-3 bg-neutral-900 text-neutral-100 rounded-lg border border-neutral-700 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all resize-none placeholder:text-neutral-500"
            />
            <div className="flex justify-end gap-3 mt-3">
              <button
                onClick={handleCommentSubmit}
                disabled={isSubmitting || !newComment.trim()}
                className="px-6 py-2 bg-primary-500 text-white rounded-lg font-medium hover:bg-primary-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Posting...' : `Post ${post.type === 'QUESTION' ? 'Answer' : 'Comment'}`}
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
              ))
            }
          </div>
        </div>
      </div>
    </div>
  );
}
