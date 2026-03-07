/**
 * Notification Avatar Component
 *
 * Avatar with notification type icon badge, ensures consistent positioning
 */

import { getImageUrl, getInitials } from '@/lib/utils/helpers';
import { NotificationType } from '@/lib/types/notification.types';
import { Bell, Heart, MessageSquare, UserPlus, Reply, Megaphone } from 'lucide-react';

interface NotificationAvatarProps {
  sender: {
    profileImage?: string | null;
    username: string;
    firstName?: string | null;
    lastName?: string | null;
  };
  notificationType: NotificationType;
}

export function NotificationAvatar({ sender, notificationType }: NotificationAvatarProps) {
  const getNotificationIcon = (type: NotificationType) => {
    switch (type) {
      case NotificationType.FOLLOW:
        return <UserPlus className="h-3 w-3 text-blue-500" />;
      case NotificationType.POST_LIKE:
        return <Heart className="h-3 w-3 text-red-500 fill-red-500" />;
      case NotificationType.POST_COMMENT:
        return <MessageSquare className="h-3 w-3 text-green-500" />;
      case NotificationType.COMMENT_REPLY:
        return <Reply className="h-3 w-3 text-purple-500" />;
      case NotificationType.COMMENT_LIKE:
        return <Heart className="h-3 w-3 text-pink-500 fill-pink-500" />;
      case NotificationType.SYSTEM_ANNOUNCEMENT:
        return <Megaphone className="h-3 w-3 text-primary" />;
      default:
        return <Bell className="h-3 w-3 text-gray-500" />;
    }
  };

  return (
    <div className="relative shrink-0 self-start">
      {getImageUrl(sender.profileImage) ? (
        <img
          src={getImageUrl(sender.profileImage)!}
          alt={sender.username}
          className="w-10 h-10 rounded-full object-cover border border-base-300"
        />
      ) : (
        <div className="w-10 h-10 rounded-full bg-linear-to-br from-primary/20 to-secondary/20 text-primary flex items-center justify-center text-sm font-semibold border border-base-300">
          {getInitials(
            sender.firstName ?? undefined,
            sender.lastName ?? undefined,
            sender.username
          )}
        </div>
      )}
      {/* Notification Type Icon Badge */}
      <div className="absolute rounded-full -bottom-1 right-0 p-1 bg-base-100 shadow-md">
        {getNotificationIcon(notificationType)}
      </div>
    </div>
  );
}
