/**
 * BadgeIcon Component
 * Reusable badge icon display
 */

'use client';

import { getImageUrl } from '@/lib/utils/helpers';
import type { UserBadge } from '@/lib/types/user.types';

interface BadgeIconProps {
  badge: UserBadge;
  size?: 'sm' | 'md' | 'lg';
  showTooltip?: boolean;
  onClick?: () => void;
}

export default function BadgeIcon({
  badge,
  size = 'md',
  showTooltip = true,
  onClick,
}: BadgeIconProps) {
  const sizeClasses = {
    sm: 'w-10 h-10',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
  };

  const textSizeClasses = {
    sm: 'text-base',
    md: 'text-lg',
    lg: 'text-2xl',
  };

  return (
    <div
      className={`group ${onClick ? 'cursor-pointer' : ''}`}
      title={showTooltip ? badge.name : undefined}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
    >
      {badge.icon ? (
        <div
          className={`${sizeClasses[size]} rounded-full overflow-hidden border-2 border-base-300 group-hover:border-primary transition-colors`}
        >
          <img
            src={getImageUrl(badge.icon) || ''}
            alt={badge.name}
            className="w-full h-full object-cover"
          />
        </div>
      ) : (
        <div
          className={`${sizeClasses[size]} rounded-full bg-primary/10 border-2 border-base-300 group-hover:border-primary transition-colors flex items-center justify-center`}
        >
          <span className={`${textSizeClasses[size]} font-bold text-primary`}>
            {badge.name.charAt(0).toUpperCase()}
          </span>
        </div>
      )}
    </div>
  );
}
