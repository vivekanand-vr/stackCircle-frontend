/**
 * BadgesModal Component
 * Modal to display all user badges
 */

'use client';

import { X, Award } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import BadgeIcon from '@/components/badges/BadgeIcon';
import BadgeIconSkeleton from '@/components/shimmer/BadgeIconSkeleton';
import { formatDistanceToNow } from '@/lib/utils/formatting';
import type { UserBadge } from '@/lib/types/user.types';

interface BadgesModalProps {
  isOpen: boolean;
  onClose: () => void;
  badges: UserBadge[];
  username: string;
  isLoading?: boolean;
}

export default function BadgesModal({
  isOpen,
  onClose,
  badges,
  username,
  isLoading = false,
}: BadgesModalProps) {
  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-50 animate-in fade-in duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <div
          className="relative bg-base-100 rounded-xl shadow-2xl border border-base-300 max-w-3xl w-full max-h-[85vh] overflow-hidden pointer-events-auto animate-in zoom-in-95 fade-in duration-200"
          role="dialog"
          aria-modal="true"
          aria-labelledby="badges-modal-title"
        >
          {/* Header */}
          <div className="sticky top-0 bg-base-100 border-b border-base-300 p-4 sm:p-6 z-10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Award className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h2
                    id="badges-modal-title"
                    className="text-xl sm:text-2xl font-bold text-base-content"
                  >
                    {username}'s Badges
                  </h2>
                  <p className="text-sm text-base-content/60">
                    {isLoading
                      ? 'Loading...'
                      : `${badges.length} ${badges.length === 1 ? 'badge' : 'badges'} earned`}
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="text-base-content/60 hover:text-base-content transition-colors p-2 rounded-lg hover:bg-base-200"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="overflow-y-auto max-h-100 p-4 sm:p-6">
            {isLoading ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {Array.from({ length: 6 }).map((_, index) => (
                  <div
                    key={`skeleton-${index}`}
                    className="card bg-base-200 border border-base-300 rounded-xl p-4"
                  >
                    <div className="flex flex-col items-center text-center gap-3">
                      <BadgeIconSkeleton size="lg" />
                      <div className="flex-1 w-full">
                        <div className="h-4 bg-base-300 rounded animate-pulse mb-2" />
                        <div className="h-3 bg-base-300 rounded animate-pulse w-3/4 mx-auto" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : badges.length === 0 ? (
              <div className="text-center py-12">
                <Award className="w-16 h-16 text-base-content/20 mx-auto mb-4" />
                <p className="text-base-content/60">No badges earned yet</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {badges.map((badge, index) => (
                  <div
                    key={badge.badgeId || `badge-${index}`}
                    className="card bg-base-200 border border-base-300 rounded-xl p-4 hover:shadow-lg transition-shadow"
                  >
                    <div className="flex flex-col items-center text-center gap-3">
                      <BadgeIcon badge={badge} size="lg" showTooltip={false} />
                      <div className="flex-1">
                        <h3 className="font-semibold text-base-content text-sm mb-1">
                          {badge.name}
                        </h3>
                        {badge.earnedAt && (
                          <p className="text-xs text-base-content/50">
                            Earned {formatDistanceToNow(new Date(badge.earnedAt))}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="sticky bottom-0 bg-base-100 border-t border-base-300 p-4 flex justify-end">
            <Button onClick={onClose} variant="ghost" size="md">
              Close
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
