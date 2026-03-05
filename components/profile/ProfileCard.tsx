/**
 * Profile Card Component
 *
 * Displays user profile information including avatar, details, stats, and social links
 */

'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import Chip from '@/components/ui/Chip';
import { type User } from '@/lib/types/user.types';
import { type UserStats } from '@/lib/api/services/user.service';
import {
  Edit,
  Mail,
  FileText,
  MessageSquare,
  ThumbsUp,
  MapPin,
  Briefcase,
  Award,
  Code,
  Users,
  UserPlus,
  BadgeCheck,
} from 'lucide-react';
import { getImageUrl, getInitials } from '@/lib/utils/helpers';
import ProfileStatsGrid, { StatCard } from '@/components/profile/ProfileStats';
import ProfileStatsGridSkeleton from '@/components/shimmer/ProfileStatsGridSkeleton';
import SocialLinks from '@/components/profile/SocialLinks';

export interface ProfileCardProps {
  user: User;
  stats: UserStats | null;
  isLoadingStats: boolean;
  statsError: string | null;
  onEditProfile: () => void;
}

export default function ProfileCard({
  user,
  stats,
  isLoadingStats,
  statsError,
  onEditProfile,
}: ProfileCardProps) {
  const router = useRouter();

  // Function to generate stats data from API response
  const generateStatsData = (stats: UserStats | null, userId: string): StatCard[] => [
    {
      id: 'posts',
      label: 'Posts',
      value: stats?.postCount ?? 0,
      description: 'Total posts created',
      icon: FileText,
      colorClass: 'primary',
    },
    {
      id: 'comments',
      label: 'Comments',
      value: stats?.commentCount ?? 0,
      description: 'Total comments made',
      icon: MessageSquare,
      colorClass: 'secondary',
    },
    {
      id: 'likes',
      label: 'Likes',
      value: stats?.likesReceived ?? 0,
      description: 'Total likes received',
      icon: ThumbsUp,
      colorClass: 'accent',
    },
  ];

  return (
    <div className="card bg-base-200 shadow-xl mb-6 sm:mb-8 border border-base-300 rounded-2xl">
      <div className="card-body p-4 sm:p-6">
        <div className="flex flex-col gap-6">
          {/* Top Section: Image, Details, and Edit Button */}
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-start">
            {/* Profile Image */}
            <div className="avatar mx-auto sm:mx-0 shrink-0">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border-3 border-img">
                {getImageUrl(user.profileImage) ? (
                  <img
                    src={getImageUrl(user.profileImage)!}
                    alt={user.username}
                    className="object-cover rounded-full"
                  />
                ) : (
                  <div className="w-full h-full bg-linear-to-br from-primary/30 to-secondary/30 flex items-center justify-center text-3xl sm:text-4xl font-bold text-primary rounded-full">
                    {getInitials(user.firstName, user.lastName, user.username)}
                  </div>
                )}
              </div>
            </div>

            {/* User Details */}
            <div className="flex-1 text-center sm:text-left min-w-0">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 sm:justify-between">
                <div className="flex flex-col items-center sm:items-start gap-2">
                  <h2 className="text-xl sm:text-2xl font-bold text-base-content">
                    {user.firstName && user.lastName
                      ? `${user.firstName} ${user.lastName}`
                      : user.username}
                  </h2>
                  <div className="flex items-center gap-2 flex-wrap justify-center sm:justify-start">
                    <p className="text-base-content/60 text-sm sm:text-base">@{user.username}</p>
                    {user.reputation !== undefined && (
                      <>
                        <span className="text-base-content/30 hidden sm:inline">•</span>
                        <span className="inline-flex items-center gap-1 text-sm font-semibold text-accent">
                          <Award className="w-4 h-4" />
                          {user.reputation} Rep
                        </span>
                      </>
                    )}
                  </div>

                  {/* Followers/Following Stats */}
                  {!isLoadingStats && stats && (
                    <div className="flex items-center gap-4 text-sm">
                      <button
                        onClick={() =>
                          router.push(`/users?username=${user.username}&type=followers`)
                        }
                        className="flex items-center gap-1.5 text-base-content/70 hover:text-primary transition-colors"
                      >
                        <Users className="w-4 h-4" />
                        <span className="font-semibold">{stats.followerCount}</span>
                        <span className="hidden sm:inline">Followers</span>
                      </button>
                      <span className="text-base-content/30">•</span>
                      <button
                        onClick={() =>
                          router.push(`/users?username=${user.username}&type=following`)
                        }
                        className="flex items-center gap-1.5 text-base-content/70 hover:text-secondary transition-colors"
                      >
                        <UserPlus className="w-4 h-4" />
                        <span className="font-semibold">{stats.followingCount}</span>
                        <span className="hidden sm:inline">Following</span>
                      </button>
                    </div>
                  )}
                </div>
                {/* Edit Button - Desktop */}
                <Button
                  onClick={onEditProfile}
                  variant="outline"
                  className="hidden sm:flex"
                  iconLeft={<Edit className="w-4 h-4" />}
                >
                  Edit Profile
                </Button>
              </div>

              {/* Primary Info Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3">
                {user.email && (
                  <div className="flex items-center gap-2 text-base-content/70 text-sm sm:text-base">
                    <Mail className="w-4 h-4 text-primary shrink-0" />
                    <span className="truncate">{user.email}</span>
                    {user.emailVerified && (
                      <BadgeCheck className="w-4 h-4 text-blue-500 shrink-0" />
                    )}
                  </div>
                )}
                {user.jobTitle && user.company && (
                  <div className="flex items-center gap-2 text-base-content/70 text-sm sm:text-base">
                    <Briefcase className="w-4 h-4 text-primary shrink-0" />
                    <span className="truncate">
                      {user.jobTitle} at {user.company}
                    </span>
                  </div>
                )}
                {user.location && (
                  <div className="flex items-center gap-2 text-base-content/70 text-sm sm:text-base">
                    <MapPin className="w-4 h-4 text-primary shrink-0" />
                    <span className="truncate">{user.location}</span>
                  </div>
                )}
                {user.skills && user.skills.length > 0 && (
                  <div className="flex items-center gap-2 text-base-content/70 text-sm sm:text-base">
                    <Code className="w-4 h-4 text-primary shrink-0" />
                    <div className="flex flex-wrap gap-1.5">
                      {user.skills.slice(0, 5).map((skill, index) => (
                        <Chip key={index} variant="primary" size="sm">
                          {skill}
                        </Chip>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {user.bio && (
                <p className="text-base-content/60 mt-3 text-sm sm:text-base italic border-l-2 border-primary/30 pl-3">
                  &quot;{user.bio}&quot;
                </p>
              )}
            </div>
          </div>

          {/* Social Links */}
          <SocialLinks
            website={user.website}
            githubProfile={user.githubProfile}
            linkedinProfile={user.linkedinProfile}
          />
        </div>
      </div>

      {/* Profile Stats */}
      <div className="mb-6 sm:mb-8 p-4 sm:p-6">
        {isLoadingStats ? (
          <ProfileStatsGridSkeleton />
        ) : statsError ? (
          <div className="alert alert-error">
            <span>{statsError}</span>
          </div>
        ) : (
          <ProfileStatsGrid stats={generateStatsData(stats, user.id)} />
        )}
      </div>
    </div>
  );
}
