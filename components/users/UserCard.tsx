/**
 * User Card Component
 *
 * Displays user information in a card format for lists
 */

'use client';

import React from 'react';
import Link from 'next/link';
import { User, Award, FileText, MessageSquare, Users } from 'lucide-react';
import { getImageUrl, getInitials } from '@/lib/utils/helpers';
import type { User as UserType } from '@/lib/types/user.types';
import Chip from '../ui/Chip';

interface UserCardProps {
  user: UserType;
}

export default function UserCard({ user }: UserCardProps) {
  const displayName =
    user.firstName && user.lastName ? `${user.firstName} ${user.lastName}` : user.username;

  return (
    <Link href={`/user/${user.username}`}>
      <div className="card bg-base-200 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-base-300 rounded-xl cursor-pointer">
        <div className="card-body p-4 sm:p-5">
          <div className="flex items-start gap-4">
            {/* Avatar */}
            <div className="avatar shrink-0">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border-2 border-img">
                {getImageUrl(user.profileImage) ? (
                  <img
                    src={getImageUrl(user.profileImage)!}
                    alt={user.username}
                    className="object-cover rounded-full"
                  />
                ) : (
                  <div className="w-full h-full bg-linear-to-br from-primary/30 to-secondary/30 flex items-center justify-center text-xl sm:text-2xl font-bold text-primary rounded-full">
                    {getInitials(user.firstName, user.lastName, user.username)}
                  </div>
                )}
              </div>
            </div>

            {/* User Info */}
            <div className="flex-1 min-w-0">
              {/* Name and Username */}
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-base sm:text-lg font-bold text-base-content truncate">
                  {displayName}
                </h3>
                {user.reputation !== undefined && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-accent shrink-0">
                    <Award className="w-3 h-3" />
                    {user.reputation}
                  </span>
                )}
              </div>
              <p className="text-sm text-base-content/60 mb-2">@{user.username}</p>

              {/* Bio */}
              {user.bio && (
                <p className="text-sm text-base-content/70 line-clamp-2 mb-3">{user.bio}</p>
              )}

              {/* Location and Job */}
              <div className="flex flex-wrap gap-2 text-xs text-base-content/60 mb-3">
                {user.location && <span>📍 {user.location}</span>}
                {user.jobTitle && user.company && (
                  <span>
                    💼 {user.jobTitle} at {user.company}
                  </span>
                )}
              </div>

              {/* Skills */}
              {user.skills && user.skills.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {user.skills.slice(0, 3).map((skill, index) => (
                    <Chip key={index} size="sm" variant="secondary">
                      {skill}
                    </Chip>
                  ))}
                  {user.skills.length > 3 && (
                    <span className="badge badge-sm bg-base-300 text-base-content/60 border-base-300">
                      +{user.skills.length - 3}
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
