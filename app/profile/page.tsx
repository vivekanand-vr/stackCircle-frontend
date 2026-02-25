/**
 * My Profile Page
 * Shows current user details and theme selector
 */

'use client';

import React from 'react';
import Navbar from '@/components/layout/Navbar';
import PageHeader from '@/components/PageHeader';
import { KeyRound, Lock, Bell } from 'lucide-react';
import AccountSettings, { SettingOption } from '@/components/profile/AccountSettings';
import ProfileCard from '@/components/profile/ProfileCard';
import ProfileEditModal from '@/components/profile/ProfileEdit';
import ProfileCardSkeleton from '@/components/shimmer/ProfileCardSkeleton';
import AccountSettingsSkeleton from '@/components/shimmer/AccountSettingsSkeleton';
import { useProfile } from '@/hooks/useProfile';
import { toast } from '@/lib/utils/toast';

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

          {/* Loading Skeleton */}
          <ProfileCardSkeleton />
          <AccountSettingsSkeleton />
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
        <ProfileCard
          user={user}
          stats={stats}
          isLoadingStats={isLoadingStats}
          statsError={statsError}
          onEditProfile={handleEditProfile}
        />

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
