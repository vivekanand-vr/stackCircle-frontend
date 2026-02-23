/**
 * Comment Component
 * Displays a comment with replies, reactions, and actions
 */

'use client';

import { useState } from 'react';
import { formatDistanceToNow } from 'date-fns';
import { Button } from '@/components/ui/Button';
import { getImageUrl } from '@/lib/utils/helpers';
interface CommentProps {
  id: string;
  content: string;
  author: {
    id: string;
    username: string;
    firstName?: string;
    lastName?: string;
    profileImage?: string;
    reputation?: number;
  };
  likeCount: number;
  dislikeCount: number;
  createdAt: string;
  isAccepted?: boolean;
  replies?: CommentProps[];
  onReply?: (commentId: string, content: string) => void;
  onVote?: (commentId: string, type: 'up' | 'down') => void;
}

export default function Comment({
  id,
  content,
  author,
  likeCount,
  dislikeCount,
  createdAt,
  isAccepted,
  replies = [],
  onReply,
  onVote,
}: CommentProps) {
  const [showReplyBox, setShowReplyBox] = useState(false);
  const [replyContent, setReplyContent] = useState('');
  const [userVote, setUserVote] = useState<'up' | 'down' | null>(null);

  const timeAgo = formatDistanceToNow(new Date(createdAt), { addSuffix: true });
  const score = likeCount - dislikeCount;

  const handleVote = (type: 'up' | 'down') => {
    if (userVote === type) {
      setUserVote(null);
    } else {
      setUserVote(type);
      onVote?.(id, type);
    }
  };

  const handleReplySubmit = () => {
    if (replyContent.trim()) {
      onReply?.(id, replyContent);
      setReplyContent('');
      setShowReplyBox(false);
    }
  };

  return (
    <div className="group">
      <div className="flex gap-3">
        {/* Vote Section */}
        <div className="flex flex-col items-center gap-1 pt-1">
          <button
            onClick={() => handleVote('up')}
            className={`p-1 rounded hover:bg-base-200 transition-colors ${
              userVote === 'up' ? 'text-primary' : 'text-base-content/60'
            }`}
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 4l-8 8h5v8h6v-8h5z" />
            </svg>
          </button>
          <span
            className={`text-sm font-semibold ${
              score > 0 ? 'text-primary' : score < 0 ? 'text-error' : 'text-base-content/70'
            }`}
          >
            {score}
          </span>
          <button
            onClick={() => handleVote('down')}
            className={`p-1 rounded hover:bg-base-200 transition-colors ${
              userVote === 'down' ? 'text-error' : 'text-base-content/60'
            }`}
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 20l8-8h-5V4H9v8H4z" />
            </svg>
          </button>
          {isAccepted && (
            <svg className="w-5 h-5 text-accent-green mt-2" fill="currentColor" viewBox="0 0 24 24">
              <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
            </svg>
          )}
        </div>

        {/* Comment Content */}
        <div className="flex-1 min-w-0">
          {/* Author Info */}
          <div className="flex items-center gap-2 mb-2">
            <div className="w-6 h-6 rounded-full bg-gradient-primary flex items-center justify-center text-base-content text-xs font-semibold border border-img">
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
            <span className="text-primary hover:text-primary/80 font-medium text-sm cursor-pointer">
              {author.username}
            </span>
            {author.reputation !== undefined && (
              <>
                <span className="text-base-content/40 text-xs">•</span>
                <span className="text-base-content/60 text-xs">{author.reputation} reputation</span>
              </>
            )}
            <span className="text-base-content/40 text-xs">·</span>
            <span className="text-base-content/60 text-xs">{timeAgo}</span>
          </div>

          {/* Comment Text */}
          <div className="text-base-content/80 text-sm mb-3 leading-relaxed wrap-break-word whitespace-pre-wrap">
            {content}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4 mb-3">
            <button
              onClick={() => setShowReplyBox(!showReplyBox)}
              className="text-base-content/60 hover:text-primary text-xs font-medium transition-colors"
            >
              Reply
            </button>
            <button className="text-base-content/60 hover:text-base-content text-xs font-medium transition-colors">
              Share
            </button>
            <button className="text-base-content/60 hover:text-base-content text-xs font-medium transition-colors opacity-0 group-hover:opacity-100">
              Report
            </button>
          </div>

          {/* Reply Box */}
          {showReplyBox && (
            <div className="mb-4 p-3 bg-base-200/50 rounded-lg border border-base-300">
              <textarea
                value={replyContent}
                onChange={(e) => setReplyContent(e.target.value)}
                placeholder="Write your reply..."
                rows={3}
                className="w-full px-3 py-2 bg-base-200 text-base-content rounded-lg border border-base-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none placeholder:text-base-content/50 text-sm"
              />
              <div className="flex gap-2 mt-2">
                <Button onClick={handleReplySubmit} variant="primary" size="sm">
                  Post Reply
                </Button>
                <Button onClick={() => setShowReplyBox(false)} variant="ghost" size="sm">
                  Cancel
                </Button>
              </div>
            </div>
          )}

          {/* Nested Replies */}
          {replies.length > 0 && (
            <div className="mt-4 space-y-4 border-l-2 border-base-300 pl-4">
              {replies.map((reply) => (
                <Comment key={reply.id} {...reply} onReply={onReply} onVote={onVote} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
