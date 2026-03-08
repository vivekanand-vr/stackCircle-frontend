/**
 * ExploreSidebar Component
 * Displays top liked posts in the sidebar
 */

'use client';

import type { PostListItem } from '@/lib/types/post.types';
import TopPostsSkeleton from './shimmer/TopPostsSkeleton';
import Chip from './ui/Chip';

interface TopPostsProps {
  posts: PostListItem[];
  isLoading?: boolean;
  'data-tour'?: string;
}

export default function TopPosts({ posts, isLoading, 'data-tour': dataTour }: TopPostsProps) {
  if (isLoading) {
    return <TopPostsSkeleton />;
  }

  return (
    <div className="sticky top-20">
      <div
        className="card bg-base-200 shadow-lg border border-base-300 rounded-2xl p-6"
        role="complementary"
        aria-label="Trending posts"
        data-tour={dataTour}
      >
        <div className="flex items-center gap-2 mb-5">
          <svg
            className="w-5 h-5 text-primary"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 10V3L4 14h7v7l9-11h-7z"
            />
          </svg>
          <h2 className="text-lg font-bold text-base-content">Trending</h2>
        </div>

        {/* Top Liked Posts */}
        <div className="space-y-4" role="list" aria-label="Top trending posts">
          {posts.length > 0 ? (
            posts.slice(0, 5).map((post, index) => (
              <a
                key={post.id}
                href={`/post/${post.id}`}
                className="block group cursor-pointer pb-4 border-b border-base-300 last:border-b-0 last:pb-0"
              >
                <div className="flex items-start gap-3">
                  <span className="text-2xl font-bold text-primary/40 group-hover:text-primary transition-colors">
                    #{index + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-base-content group-hover:text-primary transition-colors line-clamp-2 mb-2">
                      {post.title}
                    </h3>
                    <div className="flex items-center gap-2 flex-wrap">
                      {post.tags && post.tags.length > 0 && (
                        <Chip variant="primary" size="sm">
                          #{post.tags[0].tag.name}
                        </Chip>
                      )}
                      <div className="flex items-center gap-3 text-xs text-base-content/60">
                        <span className="flex items-center gap-1">
                          <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.8 2.4z" />
                          </svg>
                          {post.likeCount}
                        </span>
                        <span className="flex items-center gap-1">
                          <svg
                            className="w-3.5 h-3.5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                            />
                          </svg>
                          {post.commentCount}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </a>
            ))
          ) : (
            <div className="text-center py-8">
              <svg
                className="w-12 h-12 text-base-content/30 mx-auto mb-3"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              <p className="text-sm text-base-content/60">No trending posts yet</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
