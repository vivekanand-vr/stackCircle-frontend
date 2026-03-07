/**
 * My Profile Page
 * Shows current user details and theme selector
 * Protected route - requires authentication
 */

'use client';

import React from 'react';
import PageHeader from '@/components/layout/PageHeader';
import { KeyRound, Lock, Bell } from 'lucide-react';
import AccountSettings, { SettingOption } from '@/components/profile/AccountSettings';
import ProfileCard from '@/components/profile/ProfileCard';
import ProfileEditModal from '@/components/profile/ProfileEdit';
import ChangePasswordModal from '@/components/profile/ChangePasswordModal';
import ProfileCardSkeleton from '@/components/shimmer/ProfileCardSkeleton';
import AccountSettingsSkeleton from '@/components/shimmer/AccountSettingsSkeleton';
import { useProfile } from '@/hooks/profile/useProfile';

const accountSettingsData: SettingOption[] = [
  {
    id: 'change-password',
    label: 'Change Password',
    icon: KeyRound,
    description: 'Update your security credentials',
  },
  // Features to add in future iterations:
  // {
  //   id: 'privacy',
  //   label: 'Privacy Settings',
  //   icon: Lock,
  //   description: 'Control your privacy preferences',
  // },
  // {
  //   id: 'notifications',
  //   label: 'Notifications',
  //   icon: Bell,
  //   description: 'Manage email and push notifications',
  // },
];

export default function ProfilePage() {
  const {
    // Auth state
    user,

    // Stats state
    stats,
    isLoadingStats,
    statsError,

    // Modal state
    isEditModalOpen,
    isSaving,
    isUploadingImage,
    isChangePasswordOpen,
    isUpdatingPassword,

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
    handleDeleteAccount,
    handleChangePassword,
    handleCloseChangePasswordModal,
  } = useProfile();

  // Show loading state while profile data is loading
  if (!user) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Page Header */}
        <div className="mb-6 sm:mb-8">
          <PageHeader
            title="My Profile"
            subtitle="Manage your profile and preferences"
            backTitle="Back to feed"
            backRoute="/feed"
          />
        </div>

        {/* Loading Skeleton */}
        <ProfileCardSkeleton />
        <AccountSettingsSkeleton />
      </div>
    );
  }

  return (
    <>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Page Header */}
        <div className="mb-6 sm:mb-8">
          <PageHeader
            title="My Profile"
            subtitle="Manage your profile and preferences"
            backTitle="Back to feed"
            backRoute="/feed"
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
        <AccountSettings
          settings={accountSettingsData}
          onSettingClick={handleSettingClick}
          onDeleteAccount={handleDeleteAccount}
          isSystemUser={user?.isSystem}
        />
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

      <ChangePasswordModal
        isOpen={isChangePasswordOpen}
        onClose={handleCloseChangePasswordModal}
        onSubmit={handleChangePassword}
        isSubmitting={isUpdatingPassword}
      />
    </>
  );
}
