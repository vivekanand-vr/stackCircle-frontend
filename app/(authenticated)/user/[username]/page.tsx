/**
 * User Profile View Page
 *
 * Displays another user's profile with follow/unfollow functionality
 */

'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import PageHeader from '@/components/layout/PageHeader';
import ProfileCardSkeleton from '@/components/shimmer/ProfileCardSkeleton';
import { Button } from '@/components/ui/Button';
import { UserPlus, UserMinus, Mail, Award, Bell, BellOff } from 'lucide-react';
import { useUserProfile } from '@/hooks/users/useUserProfile';
import { useAuth } from '@/lib/context/AuthContext';
import { getImageUrl, getInitials } from '@/lib/utils/helpers';

export default function UserProfileViewPage() {
  const params = useParams();
  const username = params.username as string;
  const { isAuthenticated } = useAuth();

  const {
    user,
    stats,
    isLoading,
    isLoadingStats,
    error,
    statsError,
    isFollowing,
    isFollowLoading,
    followError,
    notifyOnPosts,
    isNotificationLoading,
    toggleFollow,
    toggleNotifications,
  } = useUserProfile(username);

  // Loading state
  if (isLoading) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="mb-6 sm:mb-8">
          <PageHeader
            title="User Profile"
            subtitle="Loading..."
            backTitle="Back to users"
            backRoute="/users"
          />
        </div>
        <ProfileCardSkeleton />
      </div>
    );
  }

  // Error state
  if (error || !user) {
    return (
      <>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="mb-6 sm:mb-8">
            <PageHeader
              title="User Profile"
              subtitle="Error loading profile"
              backTitle="Back to users"
              backRoute="/users"
            />
          </div>
          <div className="alert alert-error">
            <span>{error || 'User not found'}</span>
          </div>
        </div>
      </>
    );
  }

  const displayName =
    user.firstName && user.lastName ? `${user.firstName} ${user.lastName}` : user.username;

  return (
    <>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Page Header */}
        <div className="mb-6 sm:mb-8">
          <PageHeader
            title={displayName}
            subtitle={`@${user.username}`}
            backTitle="Back to users"
            backRoute="/users"
          />
        </div>

        {/* Follow Error */}
        {followError && (
          <div className="alert alert-error mb-6">
            <span>{followError}</span>
          </div>
        )}

        {/* Action Buttons */}
        {isAuthenticated && (
          <div className="flex gap-3 mb-6">
            <Button
              onClick={toggleFollow}
              variant={isFollowing ? 'outline' : 'primary'}
              disabled={isFollowLoading}
              iconLeft={
                isFollowing ? <UserMinus className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />
              }
              className="flex-1 sm:flex-initial"
            >
              {isFollowLoading ? 'Loading...' : isFollowing ? 'Unfollow' : 'Follow'}
            </Button>
            {isFollowing && (
              <Button
                onClick={toggleNotifications}
                variant="outline"
                disabled={isNotificationLoading}
                iconLeft={
                  notifyOnPosts ? <Bell className="w-4 h-4" /> : <BellOff className="w-4 h-4" />
                }
                className="flex-none"
                title={notifyOnPosts ? 'Disable post notifications' : 'Enable post notifications'}
              >
                <span className="hidden sm:inline">
                  {isNotificationLoading
                    ? 'Loading...'
                    : notifyOnPosts
                      ? 'Notifications On'
                      : 'Notifications Off'}
                </span>
              </Button>
            )}
            {user.email && (
              <Button
                variant="outline"
                iconLeft={<Mail className="w-4 h-4" />}
                onClick={() => (window.location.href = `mailto:${user.email}`)}
                className="hidden sm:flex"
              >
                Message
              </Button>
            )}
          </div>
        )}

        {/* Profile Card */}
        <div className="card bg-base-200 shadow-xl mb-6 sm:mb-8 border border-base-300 rounded-2xl">
          <div className="card-body p-4 sm:p-6">
            <div className="flex flex-col gap-6">
              {/* Top Section: Image and Details */}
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
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-2">
                    <h2 className="text-xl sm:text-2xl font-bold text-base-content">
                      {displayName}
                    </h2>
                    {user.reputation !== undefined && (
                      <span className="inline-flex items-center gap-1 text-sm font-semibold text-accent">
                        <Award className="w-4 h-4" />
                        {user.reputation} Rep
                      </span>
                    )}
                  </div>
                  <p className="text-base-content/60 text-sm sm:text-base mb-3">@{user.username}</p>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary">{stats?.postCount || 0}</div>
                      <div className="text-xs text-base-content/60">Posts</div>
                    </div>
                    <div
                      className="text-center cursor-pointer hover:opacity-80 transition-opacity"
                      onClick={() =>
                        (window.location.href = `/users?username=${user.username}&type=followers`)
                      }
                    >
                      <div className="text-2xl font-bold text-secondary">
                        {stats?.followerCount || 0}
                      </div>
                      <div className="text-xs text-base-content/60">Followers</div>
                    </div>
                    <div
                      className="text-center cursor-pointer hover:opacity-80 transition-opacity"
                      onClick={() =>
                        (window.location.href = `/users?username=${user.username}&type=following`)
                      }
                    >
                      <div className="text-2xl font-bold text-accent">
                        {stats?.followingCount || 0}
                      </div>
                      <div className="text-xs text-base-content/60">Following</div>
                    </div>
                  </div>

                  {/* Bio */}
                  {user.bio && (
                    <p className="text-base-content/60 text-sm sm:text-base italic border-l-2 border-primary/30 pl-3 mb-3">
                      &quot;{user.bio}&quot;
                    </p>
                  )}

                  {/* Additional Info */}
                  <div className="space-y-2 text-sm text-base-content/70">
                    {user.location && <p>📍 {user.location}</p>}
                    {user.jobTitle && user.company && (
                      <p>
                        💼 {user.jobTitle} at {user.company}
                      </p>
                    )}
                    {user.website && (
                      <p>
                        🔗{' '}
                        <a
                          href={user.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary hover:underline"
                        >
                          {user.website}
                        </a>
                      </p>
                    )}
                  </div>

                  {/* Skills */}
                  {user.skills && user.skills.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {user.skills.map((skill, index) => (
                        <span
                          key={index}
                          className="badge badge-sm bg-primary/10 text-primary border-primary/20"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
