/**
 * MentionDropdown Component
 *
 * Displays a dropdown list of users to mention when typing "@" in comments
 */

'use client';

import React, { useEffect, useRef } from 'react';
import type { User } from '@/lib/types/user.types';
import { getImageUrl, getInitials } from '@/lib/utils/helpers';
import { MentionDropdownSkeleton } from '@/components/shimmer/MentionDropdownSkeleton';

interface MentionDropdownProps {
  /** List of users to display */
  users: User[];
  /** Loading state */
  isLoading: boolean;
  /** Currently selected index (keyboard navigation) */
  selectedIndex: number;
  /** Optional absolute coordinates for manual placement */
  position?: { top: number; left: number };
  /** Callback when user is selected */
  onSelect: (user: User) => void;
  /** Search query for highlighting */
  query: string;
}

export default function MentionDropdown({
  users,
  isLoading,
  selectedIndex,
  position,
  onSelect,
  query,
}: MentionDropdownProps) {
  const dropdownRef = useRef<HTMLDivElement>(null);
  const hasCustomPosition = Boolean(position);
  const placementClass = hasCustomPosition ? '' : 'bottom-full left-0 mb-2';
  const placementStyle = hasCustomPosition
    ? { top: position!.top, left: position!.left, transform: 'translateY(-100%) translateY(-8px)' }
    : undefined;

  // Scroll selected item into view
  useEffect(() => {
    if (dropdownRef.current && selectedIndex >= 0) {
      const selectedItem = dropdownRef.current.children[selectedIndex] as HTMLElement;
      if (selectedItem) {
        selectedItem.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
    }
  }, [selectedIndex]);

  // Show loading state
  if (isLoading) {
    return (
      <div
        className={`absolute ${placementClass} z-50 w-56 sm:w-64 md:w-72 max-w-[85vw] bg-base-100 rounded-lg shadow-xl border border-base-300 overflow-hidden`}
        style={placementStyle}
      >
        <MentionDropdownSkeleton />
      </div>
    );
  }

  // No results
  if (users.length === 0) {
    return (
      <div
        className={`absolute ${placementClass} z-50 w-56 sm:w-64 md:w-72 max-w-[85vw] bg-base-100 rounded-lg shadow-xl border border-base-300 p-4`}
        style={placementStyle}
      >
        <p className="text-sm text-base-content/60 text-center">No users found</p>
      </div>
    );
  }

  return (
    <div
      ref={dropdownRef}
      className={`absolute ${placementClass} z-50 w-56 sm:w-64 md:w-72 max-w-[85vw] bg-base-100 rounded-lg shadow-xl border border-base-300 overflow-hidden max-h-64 overflow-y-auto`}
      style={placementStyle}
    >
      {/* User List */}
      <div className="py-1">
        {users.map((user, index) => {
          const displayName =
            user.firstName && user.lastName ? `${user.firstName} ${user.lastName}` : user.username;
          const isSelected = index === selectedIndex;

          return (
            <button
              key={user.id}
              onClick={() => onSelect(user)}
              className={`w-full px-3 py-2.5 flex items-center gap-3 transition-colors ${
                isSelected
                  ? 'bg-primary/10 border-l-2 border-primary'
                  : 'hover:bg-base-200 border-l-2 border-transparent'
              }`}
              type="button"
            >
              {/* Avatar */}
              <div className="shrink-0">
                {user.profileImage ? (
                  <img
                    src={getImageUrl(user.profileImage) || ''}
                    alt={displayName}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="text-xs font-semibold text-primary">
                      {getInitials(displayName)}
                    </span>
                  </div>
                )}
              </div>

              {/* User Info */}
              <div className="flex-1 min-w-0 text-left">
                <p className="text-sm font-medium text-base-content truncate">{displayName}</p>
                <p className="text-xs text-base-content/60 truncate">@{user.username}</p>
              </div>

              {/* Selected Indicator */}
              {isSelected && (
                <div className="shrink-0">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
