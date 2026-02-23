/**
 * My Profile Page
 * Shows current user details and theme selector
 */

'use client';

import React from 'react';
import Navbar from '@/components/layout/Navbar';
import PageHeader from '@/components/PageHeader';
import { Button } from '@/components/ui/Button';
import Chip from '@/components/ui/Chip';
import { type UserStats } from '@/lib/api/services/user.service';
import {
  KeyRound,
  Lock,
  Bell,
  Edit,
  Mail,
  FileText,
  MessageSquare,
  ThumbsUp,
  Loader2,
  MapPin,
  Globe,
  Github,
  Linkedin,
  Briefcase,
  Award,
  Code,
} from 'lucide-react';
import AccountSettings, { SettingOption } from '@/components/profile/AccountSettings';
import { getImageUrl, getInitials } from '@/lib/utils/helpers';
import ProfileStatsGrid, { StatCard } from '@/components/profile/ProfileStats';
import ProfileEditModal from '@/components/profile/ProfileEdit';
import { useProfile } from '@/hooks/useProfile';

// Function to generate stats data from API response
const generateStatsData = (stats: UserStats | null): StatCard[] => [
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

const accountSettingsData: SettingOption[] = [
  {
    id: 'change-password',
    label: 'Change Password',
    icon: KeyRound,
    description: 'Update your security credentials',
  },
  {
    id: 'privacy',
    label: 'Privacy Settings',
    icon: Lock,
    description: 'Control your privacy preferences',
  },
  {
    id: 'notifications',
    label: 'Notifications',
    icon: Bell,
    description: 'Manage email and push notifications',
  },
];

export default function ProfilePage() {
  const {
    // Auth state
    user,
    isAuthenticated,
    isAuthLoading,

    // Stats state
    stats,
    isLoadingStats,
    statsError,

    // Modal state
    isEditModalOpen,
    isSaving,
    isUploadingImage,

    // Form state
    formData,
    skillInput,
    setSkillInput,
    imagePreview,

    // Handlers
    handleSettingClick,
    handleEditProfile,
    handleCloseModal,
    handleInputChange,
    handleAddSkill,
    handleRemoveSkill,
    handleImageUpload,
    handleImageDelete,
    handleSaveProfile,
  } = useProfile();

  // Show loading state while auth is initializing
  if (isAuthLoading) {
    return (
      <div className="min-h-screen bg-base-100 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-primary animate-spin mx-auto mb-4" />
          <p className="text-base-content/60">Loading profile...</p>
        </div>
      </div>
    );
  }

  // Don't render if not authenticated (will redirect)
  if (!isAuthenticated || !user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-base-200">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Page Header */}
        <div className="mb-6 sm:mb-8">
          <PageHeader
            title="My Profile"
            subtitle="Manage your profile and preferences"
            backTitle="Back to feed"
          />
        </div>

        {/* Profile Card */}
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
                        <p className="text-base-content/60 text-sm sm:text-base">
                          @{user.username}
                        </p>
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
                    </div>
                    {/* Edit Button - Desktop */}
                    <Button
                      onClick={handleEditProfile}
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
                  </div>

                  {user.bio && (
                    <p className="text-base-content/60 mt-3 text-sm sm:text-base italic border-l-2 border-primary/30 pl-3">
                      &quot;{user.bio}&quot;
                    </p>
                  )}
                </div>
              </div>

              {/* Additional Information Section */}
              {(user.website ||
                user.githubProfile ||
                user.linkedinProfile ||
                (user.skills && user.skills.length > 0)) && (
                <div className="pt-4 border-t border-base-300">
                  {/* Social Links */}
                  {(user.website || user.githubProfile || user.linkedinProfile) && (
                    <div className="flex justify-start sm:justify-center mb-4">
                      <div className="flex flex-wrap gap-2 sm:gap-3 justify-center sm:justify-start">
                        {user.website && (
                          <a
                            href={
                              user.website.startsWith('http')
                                ? user.website
                                : `https://${user.website}`
                            }
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 px-2.5 sm:px-3 py-1.5 sm:py-2 bg-base-100 hover:bg-primary/10 border border-base-300 hover:border-primary rounded-lg transition-all text-xs sm:text-sm text-base-content/70 hover:text-primary"
                          >
                            <Globe className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                            <span className="truncate max-w-28 sm:max-w-40">
                              {user.website.replace(/^https?:\/\//, '')}
                            </span>
                          </a>
                        )}
                        {user.githubProfile && (
                          <a
                            href={
                              user.githubProfile.startsWith('http')
                                ? user.githubProfile
                                : `https://github.com/${user.githubProfile}`
                            }
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 px-2.5 sm:px-3 py-1.5 sm:py-2 bg-base-100 hover:bg-primary/10 border border-base-300 hover:border-primary rounded-lg transition-all text-xs sm:text-sm text-base-content/70 hover:text-primary"
                          >
                            <Github className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                            <span className="truncate max-w-28">
                              {user.githubProfile.replace('https://github.com/', '')}
                            </span>
                          </a>
                        )}
                        {user.linkedinProfile && (
                          <a
                            href={
                              user.linkedinProfile.startsWith('http')
                                ? user.linkedinProfile
                                : `https://linkedin.com/in/${user.linkedinProfile}`
                            }
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 px-2.5 sm:px-3 py-1.5 sm:py-2 bg-base-100 hover:bg-primary/10 border border-base-300 hover:border-primary rounded-lg transition-all text-xs sm:text-sm text-base-content/70 hover:text-primary"
                          >
                            <Linkedin className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                            <span>LinkedIn</span>
                          </a>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Skills */}
                  {user.skills && user.skills.length > 0 && (
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <Code className="w-4 h-4 text-primary" />
                        <h4 className="text-sm font-semibold text-base-content">Skills</h4>
                      </div>
                      <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
                        {user.skills.map((skill, index) => (
                          <Chip key={index} variant="primary" size="sm">
                            {skill}
                          </Chip>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
          {/* Profile Stats */}
          <div className="mb-6 sm:mb-8 p-4 sm:p-6">
            {isLoadingStats ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="w-8 h-8 text-primary animate-spin" />
                <span className="ml-3 text-base-content/60">Loading statistics...</span>
              </div>
            ) : statsError ? (
              <div className="alert alert-error">
                <span>{statsError}</span>
              </div>
            ) : (
              <ProfileStatsGrid stats={generateStatsData(stats)} />
            )}
          </div>
        </div>

        {/* Account Settings */}
        <AccountSettings settings={accountSettingsData} onSettingClick={handleSettingClick} />
      </div>

      {/* Edit Profile Modal */}
      <ProfileEditModal
        isOpen={isEditModalOpen}
        user={user}
        formData={formData}
        isSaving={isSaving}
        isUploadingImage={isUploadingImage}
        imagePreview={imagePreview}
        skillInput={skillInput}
        setSkillInput={setSkillInput}
        onClose={handleCloseModal}
        onSave={handleSaveProfile}
        onInputChange={handleInputChange}
        onAddSkill={handleAddSkill}
        onRemoveSkill={handleRemoveSkill}
        onImageUpload={handleImageUpload}
        onImageDelete={handleImageDelete}
      />
    </div>
  );
}
