/**
 * Notification Dropdown Component
 *
 * Displays list of notifications with actions
 */

'use client';

import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { getImageUrl, getInitials } from '@/lib/utils/helpers';
import { formatDistanceToNow } from '@/lib/utils/formatting';
import { NotificationType, type Notification } from '@/lib/types/notification.types';
import {
  Bell,
  Heart,
  MessageSquare,
  UserPlus,
  Reply,
  CheckCheck,
  Trash2,
  X,
  Loader2,
} from 'lucide-react';

interface NotificationDropdownProps {
  isOpen: boolean;
  notifications: Notification[];
  unreadCount: number;
  isLoading: boolean;
  hasMore: boolean;
  onClose: () => void;
  onMarkAsRead: (notificationId: string) => void;
  onMarkAllAsRead: () => void;
  onDelete: (notificationId: string) => void;
  onDeleteAllRead: () => void;
  onLoadMore: () => void;
}

export function NotificationDropdown({
  isOpen,
  notifications,
  unreadCount,
  isLoading,
  hasMore,
  onClose,
  onMarkAsRead,
  onMarkAllAsRead,
  onDelete,
  onDeleteAllRead,
  onLoadMore,
}: NotificationDropdownProps) {
  const router = useRouter();
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    if (!isOpen) return;

    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        onClose();
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const getNotificationIcon = (type: NotificationType) => {
    switch (type) {
      case NotificationType.FOLLOW:
        return <UserPlus className="h-4 w-4 text-blue-500" />;
      case NotificationType.POST_LIKE:
        return <Heart className="h-4 w-4 text-red-500" />;
      case NotificationType.POST_COMMENT:
        return <MessageSquare className="h-4 w-4 text-green-500" />;
      case NotificationType.COMMENT_REPLY:
        return <Reply className="h-4 w-4 text-purple-500" />;
      case NotificationType.COMMENT_LIKE:
        return <Heart className="h-4 w-4 text-pink-500" />;
      default:
        return <Bell className="h-4 w-4 text-gray-500" />;
    }
  };

  const handleNotificationClick = (notification: Notification) => {
    // Mark as read if unread
    if (!notification.isRead) {
      onMarkAsRead(notification.id);
    }

    // Navigate to the relevant page
    if (notification.type === NotificationType.FOLLOW) {
      router.push(`/user/${notification.sender.username}`);
    } else if (notification.post) {
      router.push(`/post/${notification.post.id}`);
    }

    onClose();
  };

  return (
    <div
      ref={dropdownRef}
      className="absolute right-0 mt-2 w-96 max-h-150 bg-base-200 border border-base-300 rounded-lg shadow-xl overflow-hidden flex flex-col"
      role="menu"
      aria-label="Notifications menu"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-base-300 bg-base-200 sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <Bell className="h-5 w-5 text-primary" />
          <h3 className="font-semibold text-base-content">Notifications</h3>
          {unreadCount > 0 && (
            <span className="px-2 py-0.5 text-xs font-medium bg-primary text-primary-content rounded-full">
              {unreadCount}
            </span>
          )}
        </div>
        <button
          onClick={onClose}
          className="p-1 hover:bg-base-300 rounded transition-colors"
          aria-label="Close notifications"
        >
          <X className="h-5 w-5 text-base-content/70" />
        </button>
      </div>

      {/* Actions */}
      {notifications.length > 0 && (
        <div className="flex items-center gap-2 px-4 py-2 border-b border-base-300 bg-base-100">
          {unreadCount > 0 && (
            <Button
              onClick={onMarkAllAsRead}
              variant="ghost"
              size="sm"
              className="text-xs"
              iconLeft={<CheckCheck className="h-3.5 w-3.5" />}
            >
              Mark all read
            </Button>
          )}
          {notifications.some((n) => n.isRead) && (
            <Button
              onClick={onDeleteAllRead}
              variant="ghost"
              size="sm"
              className="text-xs text-error hover:bg-error/10"
              iconLeft={<Trash2 className="h-3.5 w-3.5" />}
            >
              Clear read
            </Button>
          )}
        </div>
      )}

      {/* Notifications List */}
      <div className="flex-1 overflow-y-auto">
        {isLoading && notifications.length === 0 ? (
          <div className="flex items-center justify-center p-8">
            <Loader2 className="h-6 w-6 animate-spin text-primary" />
          </div>
        ) : notifications.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-8 text-center">
            <Bell className="h-12 w-12 text-base-content/30 mb-3" />
            <p className="text-base-content/60 text-sm">No notifications yet</p>
            <p className="text-base-content/40 text-xs mt-1">
              We'll notify you when something happens
            </p>
          </div>
        ) : (
          <div className="divide-y divide-base-300">
            {notifications.map((notification) => (
              <div
                key={notification.id}
                className={`p-4 hover:bg-base-300/50 transition-colors cursor-pointer ${
                  !notification.isRead ? 'bg-primary/5' : ''
                }`}
                onClick={() => handleNotificationClick(notification)}
              >
                <div className="flex gap-3">
                  {/* Sender Avatar */}
                  <div className="shrink-0">
                    {getImageUrl(notification.sender.profileImage) ? (
                      <img
                        src={getImageUrl(notification.sender.profileImage)!}
                        alt={notification.sender.username}
                        className="w-10 h-10 rounded-full object-cover border border-img"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-primary/20 text-primary flex items-center justify-center text-sm font-medium border border-img">
                        {getInitials(
                          notification.sender.firstName,
                          notification.sender.lastName,
                          notification.sender.username
                        )}
                      </div>
                    )}
                    {/* Notification Type Icon Badge */}
                    <div className="relative -top-3 -right-6 w-6 h-6 rounded-full bg-base-200 border-2 border-base-200 flex items-center justify-center">
                      {getNotificationIcon(notification.type)}
                    </div>
                  </div>

                  {/* Notification Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <p className="text-sm text-base-content">
                        <span className="font-medium">
                          {notification.sender.firstName && notification.sender.lastName
                            ? `${notification.sender.firstName} ${notification.sender.lastName}`
                            : notification.sender.username}
                        </span>{' '}
                        <span className="text-base-content/70">{notification.message}</span>
                      </p>
                      {!notification.isRead && (
                        <div className="shrink-0 w-2 h-2 bg-primary rounded-full mt-1" />
                      )}
                    </div>

                    {/* Post/Comment Preview */}
                    {notification.post && (
                      <p className="text-xs text-base-content/60 truncate mb-1">
                        "{notification.post.title}"
                      </p>
                    )}

                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs text-base-content/50">
                        {formatDistanceToNow(notification.createdAt)}
                      </p>

                      {/* Actions */}
                      <div className="flex items-center gap-1">
                        {!notification.isRead && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onMarkAsRead(notification.id);
                            }}
                            className="p-1 hover:bg-base-300 rounded transition-colors"
                            title="Mark as read"
                            aria-label="Mark as read"
                          >
                            <CheckCheck className="h-3.5 w-3.5 text-base-content/60" />
                          </button>
                        )}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onDelete(notification.id);
                          }}
                          className="p-1 hover:bg-error/10 rounded transition-colors"
                          title="Delete notification"
                          aria-label="Delete notification"
                        >
                          <Trash2 className="h-3.5 w-3.5 text-error/70" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Load More */}
            {hasMore && (
              <div className="p-4 text-center">
                <Button
                  onClick={onLoadMore}
                  variant="ghost"
                  size="sm"
                  className="text-sm"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin mr-2" />
                      Loading...
                    </>
                  ) : (
                    'Load more'
                  )}
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
