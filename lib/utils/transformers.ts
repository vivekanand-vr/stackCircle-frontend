/**
 * Data transformation utilities
 * Transforms API response data into component-ready formats
 */

import type { Comment as CommentType, PostListItem } from '@/lib/types/post.types';

export interface PostCardData {
  id: string;
  title: string;
  content: string;
  author: {
    id: string;
    username: string;
    profileImage?: string;
  };
  type: string;
  upvotes: number;
  views: number;
  commentCount: number;
  createdAt: string;
  tags?: string[];
}

/**
 * UI-friendly shape of a comment tree used by components.
 */
export interface CommentData {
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
  isLiked?: boolean;
  isDisliked?: boolean;
  replies?: CommentData[];
}

/**
 * Transform API post list items to PostCard component data format
 * @param posts - Array of posts from API response
 * @returns Array of posts formatted for PostCard component
 */
export function transformPostListItems(posts: PostListItem[]): PostCardData[] {
  return posts.map((post) => ({
    id: post.id,
    title: post.title,
    content: post.content,
    author: post.author,
    type: post.type,
    upvotes: post.likeCount - post.dislikeCount,
    views: post.viewCount,
    commentCount: post.commentCount,
    createdAt: post.createdAt,
    tags: post.tags?.map((pt) => pt.tag.name),
  }));
}

/**
 * Transform API comment shape into UI-friendly data while keeping nested replies intact.
 */
export function transformCommentTree(comment: CommentType): CommentData | null {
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
    isLiked: comment.isLiked,
    isDisliked: comment.isDisliked,
    replies: comment.replies
      ?.map((reply) => transformCommentTree(reply))
      .filter((r): r is CommentData => r !== null),
  };
}
