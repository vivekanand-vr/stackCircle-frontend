/**
 * UserBadges Component
 * Displays user's earned badges in the sidebar
 */

'use client';

import { getImageUrl } from '@/lib/utils/helpers';
import { Award } from 'lucide-react';
import type { UserBadge } from '@/lib/types/user.types';

interface UserBadgesProps {
  badges: UserBadge[];
}

export default function UserBadges({ badges }: UserBadgesProps) {
  if (badges.length === 0) {
    return null;
  }

  const displayBadges = badges.slice(0, 3);

  return (
    <div className="mb-6">
      <div
        className="card bg-base-100 shadow-lg border border-base-300 rounded-2xl p-6"
        role="complementary"
        aria-label="Your badges"
      >
        <div className="flex items-center gap-2 mb-4">
          <Award className="w-5 h-5 text-primary" aria-hidden="true" />
          <h2 className="text-lg font-bold text-base-content">Your Badges</h2>
        </div>

        {/* Badges List */}
        <div className="flex items-center gap-3" role="list" aria-label="Earned badges">
          {displayBadges.map((badge) => (
            <div
              key={badge.badgeId}
              className="group cursor-pointer"
              title={badge.name}
              role="listitem"
            >
              {badge.icon ? (
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-base-300 group-hover:border-primary transition-colors">
                  <img
                    src={getImageUrl(badge.icon) || ''}
                    alt={badge.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="w-12 h-12 rounded-full bg-primary/10 border-2 border-base-300 group-hover:border-primary transition-colors flex items-center justify-center">
                  <span className="text-lg font-bold text-primary">
                    {badge.name.charAt(0).toUpperCase()}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Show count if more badges */}
        {badges.length > 3 && (
          <p className="text-xs text-base-content/60 mt-4">
            +{badges.length - 3} more {badges.length - 3 === 1 ? 'badge' : 'badges'}
          </p>
        )}
      </div>
    </div>
  );
}
