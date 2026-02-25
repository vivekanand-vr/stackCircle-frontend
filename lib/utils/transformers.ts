/**
 * Data transformation utilities
 * Transforms API response data into component-ready formats
 */

import type { PostListItem } from '@/lib/types/post.types';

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
