/**
 * PostCard Component
 * Displays a post in the feed with title, content preview, author info, and stats
 */

'use client';

import Link from 'next/link';
import { formatDistanceToNow } from 'date-fns';
import { ThumbsUp, Eye, MessageSquare, MoreVertical } from 'lucide-react';
import { getImageUrl } from '@/lib/utils/helpers';
import Chip from '@/components/ui/Chip';

interface PostCardProps {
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
  showMenu?: boolean;
  onMenuClick?: () => void;
}

export default function PostCard({
  id,
  title,
  content,
  author,
  type,
  upvotes,
  views,
  commentCount,
  createdAt,
  tags,
  showMenu = false,
  onMenuClick,
}: PostCardProps) {
  const getTypeColor = (type: string) => {
    switch (type) {
      case 'QUESTION':
        return 'text-accent';
      case 'PROBLEM':
        return 'text-warning';
      case 'IDEA':
        return 'text-accent';
      case 'TUTORIAL':
        return 'text-primary';
      case 'DISCUSSION':
        return 'text-primary';
      case 'SHOWCASE':
        return 'text-accent';
      case 'ANNOUNCEMENT':
        return 'text-secondary';
      default:
        return 'text-base-content/70';
    }
  };

  const timeAgo = formatDistanceToNow(new Date(createdAt), { addSuffix: true });

  return (
    <div 
      className="card bg-base-100 shadow-md rounded-xl border border-base-300 p-4 hover:border-primary/50 transition-all duration-300 group"
      role="article"
      aria-label={`Post by ${author.username}: ${title}`}
    >
      <div className="flex items-start gap-3">
        {/* Author Avatar */}
        <Link href={`/user/${author.username}`}>
          <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center text-base-content font-semibold shrink-0 cursor-pointer hover:ring-2 hover:ring-primary border border-img transition-all">
            {getImageUrl(author.profileImage) ? (
              <img
                src={getImageUrl(author.profileImage)!}
                alt={author.username}
                className="w-full h-full rounded-full object-cover"
              />
            ) : (
              <span>{author.username[0].toUpperCase()}</span>
            )}
          </div>
        </Link>

        {/* Post Content */}
        <div className="flex-1 min-w-0">
          {/* Author Info */}
          <div className="flex items-center gap-2 mb-2">
            <Link
              href={`/user/${author.username}`}
              className="text-base-content/80 hover:text-primary font-medium text-sm transition-colors"
            >
              {author.username}
            </Link>
            <span className="text-base-content/50 text-xs">·</span>
            <span className="text-base-content/60 text-xs">{timeAgo}</span>
            <span className={`text-xs font-semibold ${getTypeColor(type)} ml-auto`}>{type}</span>
          </div>

          {/* Post Title */}
          <Link href={`/post/${id}`}>
            <h3 className="text-base-content text-base font-semibold mb-2 group-hover:text-primary transition-colors line-clamp-2 cursor-pointer">
              {title}
            </h3>
          </Link>

          {/* Post Content Preview */}
          <p className="text-base-content/70 text-sm mb-3 line-clamp-2">{content}</p>

          {/* Tags */}
          {tags && tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-3">
              {tags.slice(0, 3).map((tag, index) => (
                <Chip key={index} variant="primary" size="sm">
                  #{tag}
                </Chip>
              ))}
            </div>
          )}

          {/* Stats */}
          <div className="flex items-center gap-4 text-sm text-base-content/60">
            {/* Upvotes */}
            <div className="flex items-center gap-1.5 hover:text-primary transition-colors cursor-pointer">
              <ThumbsUp className="w-4 h-4" />
              <span>{upvotes}</span>
            </div>

            {/* Views */}
            <div className="flex items-center gap-1.5">
              <Eye className="w-4 h-4" />
              <span>{views}</span>
            </div>

            {/* Comments */}
            <div className="flex items-center gap-1.5 hover:text-primary transition-colors cursor-pointer">
              <MessageSquare className="w-4 h-4" />
              <span>{commentCount}</span>
            </div>
          </div>
        </div>

        {/* Three-dot Menu */}
        {showMenu && onMenuClick && (
          <button
            onClick={(e) => {
              e.preventDefault();
              onMenuClick();
            }}
            className="text-base-content/60 hover:text-base-content transition-colors p-1 opacity-0 group-hover:opacity-100"
          >
            <MoreVertical className="w-5 h-5" />
          </button>
        )}
      </div>
    </div>
  );
}
