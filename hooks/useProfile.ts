/**
 * useProfile Hook
 * Custom hook to manage profile page state and logic
 */

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/context/AuthContext';
import { UserService, type UserStats, type UpdateUserData } from '@/lib/api/services/user.service';
import { AuthService } from '@/lib/api/services/auth.service';
import { toast } from '@/lib/utils/toast';
import { UPLOAD_CONFIG } from '@/config/env';

export function useProfile() {
  const { user, isAuthenticated, isLoading: isAuthLoading, updateUser, logout } = useAuth();
  const router = useRouter();

  // Stats state
  const [stats, setStats] = useState<UserStats | null>(null);
  const [isLoadingStats, setIsLoadingStats] = useState(true);
  const [statsError, setStatsError] = useState<string | null>(null);

  // Edit profile modal state
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [isChangePasswordOpen, setIsChangePasswordOpen] = useState(false);
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);

  // Form state
  const [initialFormData, setInitialFormData] = useState<UpdateUserData>({
    firstName: '',
    lastName: '',
    phoneNumber: null,
    bio: null,
    location: null,
    website: null,
    githubProfile: null,
    linkedinProfile: null,
    company: null,
    jobTitle: null,
    skills: null,
  });

  const [formData, setFormData] = useState<UpdateUserData>({
    firstName: '',
    lastName: '',
    phoneNumber: null,
    bio: null,
    location: null,
    website: null,
    githubProfile: null,
    linkedinProfile: null,
    company: null,
    jobTitle: null,
    skills: null,
  });

  const [skillInput, setSkillInput] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  // Redirect if not authenticated (but only after auth is initialized)
  useEffect(() => {
    if (!isAuthLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthLoading, isAuthenticated, router]);

  // Fetch user stats
  useEffect(() => {
    const fetchStats = async () => {
      if (!user?.id) return;

      try {
        setIsLoadingStats(true);
        setStatsError(null);
        const userStats = await UserService.getUserStats(user.id);
        setStats(userStats);
      } catch (error) {
        console.error('Failed to fetch user stats:', error);
        setStatsError('Failed to load statistics');
        // Set default stats on error
        setStats({
          postCount: 0,
          commentCount: 0,
          likesReceived: 0,
          followerCount: 0,
          followingCount: 0,
        });
      } finally {
        setIsLoadingStats(false);
      }
    };

    fetchStats();
  }, [user?.id]);

  // Handle settings click
  const handleSettingClick = (settingId: string) => {
    switch (settingId) {
      case 'change-password':
        setIsChangePasswordOpen(true);
        break;
      case 'privacy':
      case 'notifications':
        toast.info('Coming soon', 'This setting will be available soon.');
        break;
      default:
        toast.message('This feature is not implemented yet.');
    }
  };

  // Open edit modal and populate with current user data
  const handleEditProfile = () => {
    if (!user) return;

    const currentData = {
      firstName: user.firstName || '',
      lastName: user.lastName || '',
      phoneNumber: user.phoneNumber || null,
      bio: user.bio || null,
      location: user.location || null,
      website: user.website || null,
      githubProfile: user.githubProfile || null,
      linkedinProfile: user.linkedinProfile || null,
      company: user.company || null,
      jobTitle: user.jobTitle || null,
      skills: user.skills || null,
    };

    setInitialFormData(currentData);
    setFormData(currentData);
    setImagePreview(user.profileImage || null);
    setIsEditModalOpen(true);
  };

  // Close edit modal
  const handleCloseModal = () => {
    setIsEditModalOpen(false);
  };

  // Handle form input changes
  const handleInputChange = (field: keyof UpdateUserData, value: string | null) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value === '' ? null : value,
    }));
  };

  // Handle skill management
  const handleAddSkill = () => {
    if (!skillInput.trim()) return;

    setFormData((prev) => ({
      ...prev,
      skills: [...(prev.skills || []), skillInput.trim()],
    }));
    setSkillInput('');
  };

  const handleRemoveSkill = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      skills: (prev.skills || []).filter((_, i) => i !== index),
    }));
  };

  // Handle profile image upload
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user?.id) return;

    try {
      // Validate file type
      if (!(UPLOAD_CONFIG.ALLOWED_IMAGE_TYPES as readonly string[]).includes(file.type)) {
        const allowedTypes = UPLOAD_CONFIG.ALLOWED_IMAGE_TYPES.map(
          (type) => type.split('/')[1]
        ).join(', ');

        toast.error(
          'Invalid file type',
          `Please upload one of the following formats: ${allowedTypes}`
        );
        return;
      }

      // Validate file size
      if (file.size > UPLOAD_CONFIG.MAX_IMAGE_SIZE) {
        const maxSizeMB = UPLOAD_CONFIG.MAX_IMAGE_SIZE / (1024 * 1024);
        const fileSizeMB = (file.size / (1024 * 1024)).toFixed(2);
        const message = `Maximum file size is ${maxSizeMB}MB. Your file is ${fileSizeMB}MB`;
        toast.error('File too large', message);
        return;
      }

      setIsUploadingImage(true);

      // Upload file directly to profile-image endpoint
      const updatedUser = await UserService.uploadProfileImage(user.id, file);

      // Update local state and auth context
      setImagePreview(updatedUser.profileImage || null);
      if (updateUser) {
        updateUser(updatedUser);
      }

      toast.success('Image uploaded', 'Your profile image has been updated successfully');
    } catch (error) {
      console.error('Failed to upload profile image:', error);
      toast.error('Upload failed', 'Failed to upload image. Please try again.');
    } finally {
      setIsUploadingImage(false);
      // Reset input
      e.target.value = '';
    }
  };

  // Handle profile image delete
  const handleImageDelete = async () => {
    if (!user?.id) return;

    if (!confirm('Are you sure you want to delete your profile image?')) return;

    try {
      setIsUploadingImage(true);

      const updatedUser = await UserService.deleteProfileImage(user.id);

      // Update local state and auth context
      setImagePreview(null);
      if (updateUser) {
        updateUser(updatedUser);
      }

      toast.success('Image deleted', 'Your profile image has been removed successfully');
    } catch (error) {
      console.error('Failed to delete profile image:', error);
      toast.error('Delete failed', 'Failed to delete image. Please try again.');
    } finally {
      setIsUploadingImage(false);
    }
  };

  // Handle form submission
  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user?.id) return;

    try {
      setIsSaving(true);

      // Only send changed fields
      const changedFields: Partial<UpdateUserData> = {};

      (Object.keys(formData) as Array<keyof UpdateUserData>).forEach((key) => {
        const currentValue = formData[key];
        const initialValue = initialFormData[key];

        // Handle arrays (skills) separately
        if (Array.isArray(currentValue) && Array.isArray(initialValue)) {
          if (JSON.stringify(currentValue) !== JSON.stringify(initialValue)) {
            changedFields[key] = currentValue as any;
          }
        } else if (currentValue !== initialValue) {
          changedFields[key] = currentValue as any;
        }
      });

      // Only make API call if there are changes
      if (Object.keys(changedFields).length === 0) {
        setIsEditModalOpen(false);
        return;
      }

      const updatedUser = await UserService.updateUser(user.id, changedFields);

      // Update auth context
      if (updateUser) {
        updateUser(updatedUser);
      }

      toast.success('Profile updated', 'Your profile has been updated successfully');
      // Close modal
      setIsEditModalOpen(false);
    } catch (error) {
      console.error('Failed to update profile:', error);
      toast.error('Update failed', 'Failed to update profile. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  // Handle account deletion
  const handleDeleteAccount = async () => {
    if (!user?.id) return;

    try {
      // First logout to clear session
      await logout();

      // Then delete the account
      await UserService.deleteAccount(user.id);

      toast.success('Account deleted', 'Your account has been permanently deleted.');

      // Redirect to home page
      router.push('/');
    } catch (error) {
      console.error('Failed to delete account:', error);
      toast.error('Delete failed', 'Failed to delete account. Please try again.');
      throw error; // Re-throw to let the modal handle the error state
    }
  };

  // Handle password update
  const handleChangePassword = async (data: { currentPassword: string; newPassword: string }) => {
    try {
      setIsUpdatingPassword(true);
      await AuthService.updatePassword(data);
      toast.success('Password updated', 'Your password has been updated successfully');
      setIsChangePasswordOpen(false);
    } catch (error: any) {
      const message = error?.message || 'Failed to update password. Please try again.';
      toast.error('Update failed', message);
      throw error;
    } finally {
      setIsUpdatingPassword(false);
    }
  };

  const handleCloseChangePasswordModal = () => {
    setIsChangePasswordOpen(false);
  };

  return {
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
  };
}
