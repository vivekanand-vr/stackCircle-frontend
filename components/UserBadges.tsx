/**
 * UserBadges Component
 * Displays user's earned badges in the sidebar
 */

'use client';

import { Award } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import BadgeIcon from '@/components/badges/BadgeIcon';
import BadgesModal from '@/components/badges/BadgesModal';
import { useBadgesModal } from '@/hooks/badges/useBadgesModal';
import type { UserBadge } from '@/lib/types/user.types';

interface UserBadgesProps {
  badges: UserBadge[];
  username?: string;
  'data-tour'?: string;
}

export default function UserBadges({ badges, username = 'User', 'data-tour': dataTour }: UserBadgesProps) {
  const { isOpen, badges: allBadges, isLoading, openModal, closeModal } = useBadgesModal();

  if (badges.length === 0) {
    return null;
  }

  const displayBadges = badges.slice(0, 3);

  return (
    <>
      <div className="mb-6" data-tour={dataTour}>
        <div
          className="card bg-base-200 shadow-lg border border-base-300 rounded-2xl p-6"
          role="complementary"
          aria-label="Your badges"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-primary" aria-hidden="true" />
              <h2 className="text-lg font-bold text-base-content">Your Badges</h2>
            </div>
            {badges.length > 3 && (
              <Button onClick={openModal} variant="ghost" size="sm" className="text-xs">
                View All
              </Button>
            )}
          </div>

          {/* Badges List */}
          <div className="flex items-center gap-3" role="list" aria-label="Earned badges">
            {displayBadges.map((badge) => (
              <BadgeIcon key={badge.badgeId} badge={badge} size="md" onClick={openModal} />
            ))}
          </div>

          {/* Show count if more badges */}
          {badges.length > 3 && (
            <button
              onClick={openModal}
              className="text-xs text-primary hover:text-primary/80 transition-colors mt-4 font-medium"
            >
              +{badges.length - 3} more {badges.length - 3 === 1 ? 'badge' : 'badges'}
            </button>
          )}
        </div>
      </div>

      {/* Badges Modal */}
      <BadgesModal
        isOpen={isOpen}
        onClose={closeModal}
        badges={allBadges}
        username={username}
        isLoading={isLoading}
      />
    </>
  );
}
