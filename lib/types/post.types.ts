/**
 * Post-related TypeScript Types
 */

import type { User } from './user.types';

export enum PostType {
  QUESTION = 'QUESTION',
  PROBLEM = 'PROBLEM',
  IDEA = 'IDEA',
  TUTORIAL = 'TUTORIAL',
  DISCUSSION = 'DISCUSSION',
  SHOWCASE = 'SHOWCASE',
  ANNOUNCEMENT = 'ANNOUNCEMENT',
}

export enum PostStatus {
  DRAFT = 'DRAFT',
  PUBLISHED = 'PUBLISHED',
  ARCHIVED = 'ARCHIVED',
  DELETED = 'DELETED',
}

export interface PostTag {
  postId: string;
  tagId: string;
  createdAt: string;
  tag: Tag;
}

export interface Post {
  id: string;
  title: string;
  content: string;
  slug: string;
  type: PostType;
  status: PostStatus;
  viewCount: number;
  likeCount: number;
  dislikeCount: number;
  commentCount: number;
  bookmarkCount: number;
  reportCount: number;
  popularity: number;
  author: User;
  authorId: string;
  categoryId?: string;
  category?: Category;
  tags?: PostTag[];
  categories?: any[];
  attachments?: any[];
  isPinned: boolean;
  isLocked: boolean;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
  lastActivityAt: string;
  isLiked?: boolean;
  isDisliked?: boolean;
  isBookmarked?: boolean;
  _count?: {
    comments: number;
    reactions: number;
    bookmarks: number;
  };
}

export interface PostListItem {
  id: string;
  title: string;
  content: string;
  slug: string;
  type: PostType;
  viewCount: number;
  likeCount: number;
  dislikeCount: number;
  commentCount: number;
  bookmarkCount?: number;
  reportCount?: number;
  popularity?: number;
  author: {
    id: string;
    username: string;
    firstName?: string;
    lastName?: string;
    profileImage?: string;
    reputation?: number;
  };
  tags?: PostTag[];
  categories?: any[];
  isPinned?: boolean;
  isLocked?: boolean;
  createdAt: string;
  updatedAt: string;
  publishedAt?: string | null;
  lastActivityAt?: string;
  isLiked?: boolean;
  isDisliked?: boolean;
  isBookmarked?: boolean;
}

export interface CreatePostData {
  title: string;
  content: string;
  type: PostType;
  authorId: string;
  categoryId?: string;
  tags?: string[];
}

export interface UpdatePostData {
  title?: string;
  content?: string;
  type?: PostType;
  categoryId?: string;
  tags?: string[];
}

export interface PostFilters {
  page?: number;
  limit?: number;
  sort?:
    | 'for-you'
    | 'newest'
    | 'oldest'
    | 'popularity'
    | 'trending'
    | 'most_liked'
    | 'most_commented';
  type?: PostType;
  tags?: string;
  categoryId?: string;
  authorId?: string;
  search?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  color?: string | null;
  postCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface Tag {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  color?: string | null;
  postCount: number;
  createdAt: string;
  updatedAt?: string;
}

export interface Comment {
  id: string;
  content: string;
  postId: string;
  authorId: string;
  author?: User;
  parentId?: string;
  likeCount: number;
  dislikeCount: number;
  isLiked?: boolean;
  isDisliked?: boolean;
  replies?: Comment[];
  createdAt: string;
  updatedAt: string;
}

export interface CreateCommentData {
  content: string;
  postId: string;
  authorId: string;
  parentId?: string;
}

export interface UpdateCommentData {
  content: string;
  authorId: string;
}

export enum ReactionType {
  LIKE = 'LIKE',
  DISLIKE = 'DISLIKE',
}

export interface Reaction {
  id: string;
  type: ReactionType;
  userId: string;
  postId?: string;
  commentId?: string;
  createdAt: string;
}
