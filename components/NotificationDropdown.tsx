/**
 * Notification Dropdown Component
 * Displays list of notifications with actions
 */

'use client';

import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { NotificationType, type Notification } from '@/lib/types/notification.types';
import { useAnnouncementModal } from '@/hooks';
import { NotificationItem } from './NotificationItem';
import { NotificationSkeletonList } from '@/components/shimmer/NotificationSkeleton';
import { Bell, CheckCheck, Trash2, X, Loader2 } from 'lucide-react';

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
  const { openAnnouncement } = useAnnouncementModal();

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

  const handleNotificationClick = (notification: Notification) => {
    // Mark as read if unread
    if (!notification.isRead) {
      onMarkAsRead(notification.id);
    }

    // Handle system announcement - use hook
    if (notification.type === NotificationType.SYSTEM_ANNOUNCEMENT) {
      openAnnouncement(notification);
      onClose();
      return;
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
      className="fixed sm:absolute left-1/2 sm:left-auto sm:right-0 -translate-x-1/2 sm:translate-x-0 top-16 sm:top-auto sm:mt-3 w-88 sm:w-[24rem] max-w-[92vw] sm:max-w-104 max-h-[80vh] bg-base-100 border border-base-300 rounded-xl shadow-2xl overflow-hidden flex flex-col z-50"
      role="menu"
      aria-label="Notifications menu"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-base-300 bg-linear-to-r from-primary/5 to-secondary/5">
        <div className="flex items-center gap-2.5">
          <Bell className="h-5 w-5 text-primary" />
          <div>
            <h3 className="text-base font-semibold text-base-content">Notifications</h3>
            {unreadCount > 0 && (
              <p className="text-xs text-base-content/60">{unreadCount} unread</p>
            )}
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-2 hover:bg-base-200 rounded-md transition-colors"
          aria-label="Close notifications"
        >
          <X className="h-5 w-5 text-base-content/70" />
        </button>
      </div>

      {/* Notifications List */}
      <div className="flex-1 overflow-y-auto">
        {isLoading && notifications.length === 0 ? (
          <NotificationSkeletonList count={5} />
        ) : notifications.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-12 text-center">
            <div className="p-4 bg-primary/10 rounded-full mb-4">
              <Bell className="h-10 w-10 text-primary" />
            </div>
            <h4 className="text-base font-semibold text-base-content mb-2">No notifications yet</h4>
            <p className="text-sm text-base-content/60 max-w-xs">
              When someone interacts with your posts or follows you, you'll see it here
            </p>
          </div>
        ) : (
          <div className="p-2 space-y-2">
            {notifications.map((notification) => (
              <NotificationItem
                key={notification.id}
                notification={notification}
                onClick={handleNotificationClick}
                onMarkAsRead={onMarkAsRead}
                onDelete={onDelete}
              />
            ))}

            {/* Load More */}
            {hasMore && (
              <div className="px-4 py-3 text-center border-t border-base-300 bg-base-200/30">
                <Button
                  onClick={onLoadMore}
                  variant="ghost"
                  size="sm"
                  className="w-full hover:bg-primary/10 hover:text-primary text-sm h-9"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin mr-2" />
                      Loading more...
                    </>
                  ) : (
                    'Load more notifications'
                  )}
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
      {/* Actions */}
      {notifications.length > 0 && (
        <div className="flex items-center gap-2 px-4 py-2.5 border-b border-base-300 bg-base-200/50 justify-end">
          {unreadCount > 0 && (
            <Button
              onClick={onMarkAllAsRead}
              variant="ghost"
              size="sm"
              className="text-xs h-8 hover:bg-primary/10 hover:text-primary px-3"
              iconLeft={<CheckCheck className="h-4 w-4" />}
            >
              Mark all read
            </Button>
          )}
          {notifications.some((n) => n.isRead) && (
            <Button
              onClick={onDeleteAllRead}
              variant="ghost"
              size="sm"
              className="text-xs h-8 text-error hover:bg-error/10 px-3"
              iconLeft={<Trash2 className="h-4 w-4" />}
            >
              Clear read
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
