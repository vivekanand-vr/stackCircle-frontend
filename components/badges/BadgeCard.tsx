/**
 * BadgeCard Component
 *
 * Displays a badge with its details and actions for system users
 */

'use client';

import { useState } from 'react';
import { Edit, Trash2, Award, MoreVertical } from 'lucide-react';
import { Badge as BadgeType, BadgeTier } from '@/lib/types/badge.types';
import { getImageUrl } from '@/lib/utils/helpers';

interface BadgeCardProps {
  badge: BadgeType;
  onEdit: (badge: BadgeType) => void;
  onDelete: (id: string) => void;
  onHardDelete: (id: string) => void;
  onAward: (badge: BadgeType) => void;
}

const tierColors: Record<BadgeTier, { bg: string; border: string; text: string }> = {
  [BadgeTier.BRONZE]: {
    bg: 'bg-orange-500/10',
    border: 'border-orange-500/30',
    text: 'text-orange-500',
  },
  [BadgeTier.SILVER]: {
    bg: 'bg-gray-400/10',
    border: 'border-gray-400/30',
    text: 'text-gray-400',
  },
  [BadgeTier.GOLD]: {
    bg: 'bg-yellow-500/10',
    border: 'border-yellow-500/30',
    text: 'text-yellow-500',
  },
  [BadgeTier.PLATINUM]: {
    bg: 'bg-cyan-400/10',
    border: 'border-cyan-400/30',
    text: 'text-cyan-400',
  },
};

export default function BadgeCard({
  badge,
  onEdit,
  onDelete,
  onHardDelete,
  onAward,
}: BadgeCardProps) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const tierColor = tierColors[badge.tier];

  const requirementTypeLabels: Record<string, string> = {
    posts: 'Posts',
    reputation: 'Reputation',
    likes: 'Likes',
    followers: 'Followers',
  };

  return (
    <div
      className={`bg-base-200 rounded-lg border-2 ${tierColor.border} p-4 transition-all hover:shadow-lg ${
        badge.isActive ? '' : 'opacity-50'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        {/* Badge Icon */}
        <div
          className={`w-16 h-16 rounded-full ${tierColor.bg} ${tierColor.border} border-2 flex items-center justify-center shrink-0`}
        >
          {badge.icon && getImageUrl(badge.icon) ? (
            <img
              src={getImageUrl(badge.icon)!}
              alt={badge.name}
              className="w-12 h-12 object-contain"
            />
          ) : (
            <span className={`text-2xl ${tierColor.text} font-bold`}>{badge.name.charAt(0)}</span>
          )}
        </div>

        {/* Badge Details */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <h3 className="text-lg font-semibold text-base-content truncate">{badge.name}</h3>
              <div className="flex items-center gap-2 mt-1">
                <span
                  className={`px-2 py-0.5 rounded text-xs font-medium ${tierColor.bg} ${tierColor.text}`}
                >
                  {badge.tier}
                </span>
                {!badge.isActive && (
                  <span className="px-2 py-0.5 rounded text-xs font-medium bg-error/10 text-error">
                    Inactive
                  </span>
                )}
              </div>
            </div>

            {/* Dropdown Menu */}
            <div className="relative">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="p-2 hover:bg-base-300 rounded-lg transition-colors"
                aria-label="Badge actions"
              >
                <MoreVertical className="w-5 h-5 text-base-content/60" />
              </button>

              {isDropdownOpen && (
                <div className="absolute right-0 top-full mt-2 w-56 bg-base-100 border border-base-300 rounded-lg shadow-lg z-10 overflow-hidden">
                  <button
                    onClick={() => {
                      onEdit(badge);
                      setIsDropdownOpen(false);
                    }}
                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-base-200 transition-colors text-left"
                  >
                    <Edit className="w-4 h-4" />
                    <span>Edit</span>
                  </button>
                  <button
                    onClick={() => {
                      onAward(badge);
                      setIsDropdownOpen(false);
                    }}
                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-base-200 transition-colors text-left"
                  >
                    <Award className="w-4 h-4" />
                    <span>Award</span>
                  </button>
                  <button
                    onClick={() => {
                      onDelete(badge.id);
                      setIsDropdownOpen(false);
                    }}
                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-base-200 transition-colors text-left text-warning"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>Deactivate</span>
                  </button>
                  <button
                    onClick={() => {
                      onHardDelete(badge.id);
                      setIsDropdownOpen(false);
                    }}
                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-base-200 transition-colors text-left text-error"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>Delete Permanently</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          <p className="text-sm text-base-content/70 mt-2 line-clamp-2">{badge.description}</p>

          {/* Requirement */}
          <div className="mt-3 flex items-center gap-2 text-sm">
            <span className="text-base-content/60">Requirement:</span>
            <span className="font-medium text-primary">
              {badge.requirement.count} {requirementTypeLabels[badge.requirement.type]}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
