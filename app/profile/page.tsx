/**
 * My Profile Page
 * Shows current user details and theme selector
 */

'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/lib/context/AuthContext';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import { Input } from '@/components/ui/Input';
import { UserService, type UserStats, type UpdateUserData } from '@/lib/api/services/user.service';
import { API_CONFIG } from '@/config/env';
import {
  KeyRound,
  Lock,
  Bell,
  Settings,
  LucideIcon,
  Edit,
  Mail,
  FileText,
  MessageSquare,
  ThumbsUp,
  Palette,
  Loader2,
  MapPin,
  Globe,
  Github,
  Linkedin,
  Briefcase,
  Award,
  Code,
  X,
  Upload,
  Trash2,
  Save,
  Camera,
  User,
  Phone,
} from 'lucide-react';

// Helper function to get full image URL
const getImageUrl = (imagePath: string | null | undefined): string | null => {
  if (!imagePath) return null;
  // If already a full URL, return as is
  if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
    return imagePath;
  }
  // Remove /api from BASE_URL and append the image path
  const baseUrl = API_CONFIG.BASE_URL.replace('/api', '');
  return `${baseUrl}${imagePath}`;
};

// Profile stats configuration
interface StatCard {
  id: string;
  label: string;
  value: number;
  description: string;
  icon: LucideIcon;
  colorClass: 'primary' | 'secondary' | 'accent';
}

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

// Account settings configuration
interface SettingOption {
  id: string;
  label: string;
  icon: LucideIcon;
  description?: string;
}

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

// Profile Stats Grid Component
interface ProfileStatsProps {
  stats: StatCard[];
}

function ProfileStatsGrid({ stats }: ProfileStatsProps) {
  const getColorClasses = (colorClass: 'primary' | 'secondary' | 'accent') => {
    const colorMap = {
      primary: {
        text: 'text-primary',
        bg: 'bg-primary/10',
        gradient: 'from-primary/50 to-primary',
      },
      secondary: {
        text: 'text-secondary',
        bg: 'bg-secondary/10',
        gradient: 'from-secondary/50 to-secondary',
      },
      accent: {
        text: 'text-accent',
        bg: 'bg-accent/10',
        gradient: 'from-accent/50 to-accent',
      },
    };
    return colorMap[colorClass];
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        const colors = getColorClasses(stat.colorClass);
        return (
          <div
            key={stat.id}
            className="relative overflow-hidden bg-base-200 rounded-xl shadow-lg border border-base-300 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
          >
            <div className="p-5 sm:p-6">
              {/* Icon and Value Row */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <p className="text-xs sm:text-sm font-semibold text-base-content/60 uppercase tracking-wide mb-2">
                    {stat.label}
                  </p>
                  <p
                    className={`text-4xl sm:text-5xl font-bold ${colors.text} transition-transform group-hover:scale-105`}
                  >
                    {stat.value.toLocaleString()}
                  </p>
                </div>
                <div
                  className={`p-3 rounded-xl ${colors.bg} group-hover:scale-110 transition-transform`}
                >
                  <Icon className={`w-6 h-6 sm:w-7 sm:h-7 ${colors.text}`} />
                </div>
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-base-content/50 font-medium">
                {stat.description}
              </p>
            </div>

            {/* Decorative gradient bar */}
            <div
              className={`absolute bottom-0 left-0 right-0 h-1 bg-linear-to-r ${colors.gradient} opacity-80 group-hover:opacity-100 transition-opacity`}
            ></div>
          </div>
        );
      })}
    </div>
  );
}

// Account Settings Component
interface AccountSettingsProps {
  settings: SettingOption[];
  onSettingClick?: (settingId: string) => void;
}

function AccountSettings({ settings, onSettingClick }: AccountSettingsProps) {
  return (
    <div className="card bg-base-200 shadow-xl border border-base-300">
      <div className="card-body p-4 sm:p-6">
        <h2 className="flex items-center gap-2 text-xl sm:text-2xl font-bold text-base-content mb-3 sm:mb-4">
          <Settings className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
          Account Settings
        </h2>
        <div className="space-y-2">
          {settings.map((setting) => {
            const Icon = setting.icon;
            return (
              <button
                key={setting.id}
                onClick={() => onSettingClick?.(setting.id)}
                className="btn btn-ghost justify-start w-full gap-3 hover:bg-base-300 border border-transparent hover:border-base-300 text-left"
              >
                <Icon className="w-5 h-5 text-primary shrink-0" />
                <div className="flex flex-col items-start flex-1 min-w-0">
                  <span className="text-sm sm:text-base font-medium text-base-content">
                    {setting.label}
                  </span>
                  {setting.description && (
                    <span className="text-xs text-base-content/60 truncate w-full">
                      {setting.description}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function ProfilePage() {
  const { user, isAuthenticated, isLoading: isAuthLoading, updateUser } = useAuth();
  const router = useRouter();
  const [stats, setStats] = useState<UserStats | null>(null);
  const [isLoadingStats, setIsLoadingStats] = useState(true);
  const [statsError, setStatsError] = useState<string | null>(null);

  // Edit profile modal state
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploadingImage, setIsUploadingImage] = useState(false);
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
      console.log('⚠️ Not authenticated - redirecting to login');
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
    console.log('Setting clicked:', settingId);
    // TODO: Implement navigation or modal opening based on settingId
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
      setIsUploadingImage(true);

      // Upload file directly to profile-image endpoint
      const updatedUser = await UserService.uploadProfileImage(user.id, file);

      // Update local state and auth context
      setImagePreview(updatedUser.profileImage || null);
      if (updateUser) {
        updateUser(updatedUser);
      }
    } catch (error) {
      console.error('Failed to upload profile image:', error);
      alert('Failed to upload image. Please try again.');
    } finally {
      setIsUploadingImage(false);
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
    } catch (error) {
      console.error('Failed to delete profile image:', error);
      alert('Failed to delete image. Please try again.');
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

      // Close modal
      setIsEditModalOpen(false);
    } catch (error) {
      console.error('Failed to update profile:', error);
      alert('Failed to update profile. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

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

  const getInitials = (firstName?: string, lastName?: string, username?: string) => {
    if (firstName && lastName) {
      return `${firstName[0]}${lastName[0]}`.toUpperCase();
    }
    if (username) {
      return username.slice(0, 2).toUpperCase();
    }
    return 'U';
  };

  return (
    <div className="min-h-screen bg-base-200">
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
        {/* Page Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-base-content">
            My Profile
          </h1>
          <p className="text-base-content/60 mt-2 text-sm sm:text-base">
            Manage your profile and preferences
          </p>
        </div>

        {/* Profile Card */}
        <div className="card bg-base-200 shadow-xl mb-6 sm:mb-8 border border-base-300">
          <div className="card-body p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-start sm:items-center">
              {/* Profile Image */}
              <div className="avatar mx-auto sm:mx-0">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full ring-2 ring-primary/20 ring-offset-2 ring-offset-base-100">
                  {getImageUrl(user.profileImage) ? (
                    <img
                      src={getImageUrl(user.profileImage)!}
                      alt={user.username}
                      className="object-cover rounded-full"
                    />
                  ) : (
                    <div className="w-full h-full bg-linear-to-br from-primary/30 to-secondary/30 flex items-center justify-center text-2xl sm:text-3xl font-bold text-primary rounded-full">
                      {getInitials(user.firstName, user.lastName, user.username)}
                    </div>
                  )}
                </div>
              </div>

              {/* User Details */}
              <div className="flex-1 text-center sm:text-left">
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
                  <h2 className="text-xl sm:text-2xl font-bold text-base-content">
                    {user.firstName && user.lastName
                      ? `${user.firstName} ${user.lastName}`
                      : user.username}
                  </h2>
                  {user.reputation !== undefined && (
                    <span className="inline-flex items-center gap-1 text-sm font-semibold text-accent">
                      <Award className="w-4 h-4" />
                      {user.reputation} Rep
                    </span>
                  )}
                </div>
                <p className="text-base-content/60 text-base sm:text-lg mt-1">@{user.username}</p>
                {user.email && (
                  <p className="text-base-content/70 mt-2 text-sm sm:text-base">
                    <span className="inline-flex items-center gap-2">
                      <Mail className="w-4 h-4 text-base-content/60" />
                      {user.email}
                    </span>
                  </p>
                )}
                {user.jobTitle && user.company && (
                  <p className="text-base-content/70 mt-1 text-sm sm:text-base">
                    <span className="inline-flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-base-content/60" />
                      {user.jobTitle} at {user.company}
                    </span>
                  </p>
                )}
                {user.bio && (
                  <p className="text-base-content/60 mt-3 text-sm sm:text-base italic">
                    &quot;{user.bio}&quot;
                  </p>
                )}
              </div>

              {/* Edit Button */}
              <button
                onClick={handleEditProfile}
                className="btn btn-outline btn-primary w-full sm:w-auto gap-2"
              >
                <Edit className="w-5 h-5" />
                <span>Edit Profile</span>
              </button>
            </div>
          </div>
        </div>

        {/* Additional Info Card */}
        {(user.location ||
          user.website ||
          user.githubProfile ||
          user.linkedinProfile ||
          (user.skills && user.skills.length > 0)) && (
          <div className="card bg-base-200 shadow-xl mb-6 sm:mb-8 border border-base-300">
            <div className="card-body p-4 sm:p-6">
              <h3 className="text-lg sm:text-xl font-bold text-base-content mb-4">
                Additional Information
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {user.location && (
                  <div className="flex items-center gap-3 text-base-content/70">
                    <MapPin className="w-5 h-5 text-primary shrink-0" />
                    <span className="text-sm sm:text-base">{user.location}</span>
                  </div>
                )}
                {user.website && (
                  <div className="flex items-center gap-3 text-base-content/70">
                    <Globe className="w-5 h-5 text-primary shrink-0" />
                    <a
                      href={
                        user.website.startsWith('http') ? user.website : `https://${user.website}`
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm sm:text-base hover:text-primary transition-colors truncate"
                    >
                      {user.website}
                    </a>
                  </div>
                )}
                {user.githubProfile && (
                  <div className="flex items-center gap-3 text-base-content/70">
                    <Github className="w-5 h-5 text-primary shrink-0" />
                    <a
                      href={
                        user.githubProfile.startsWith('http')
                          ? user.githubProfile
                          : `https://github.com/${user.githubProfile}`
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm sm:text-base hover:text-primary transition-colors truncate"
                    >
                      {user.githubProfile.replace('https://github.com/', '')}
                    </a>
                  </div>
                )}
                {user.linkedinProfile && (
                  <div className="flex items-center gap-3 text-base-content/70">
                    <Linkedin className="w-5 h-5 text-primary shrink-0" />
                    <a
                      href={
                        user.linkedinProfile.startsWith('http')
                          ? user.linkedinProfile
                          : `https://linkedin.com/in/${user.linkedinProfile}`
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm sm:text-base hover:text-primary transition-colors truncate"
                    >
                      {user.linkedinProfile.replace('https://linkedin.com/in/', '')}
                    </a>
                  </div>
                )}
              </div>
              {user.skills && user.skills.length > 0 && (
                <div className="mt-4 pt-4 border-t border-base-300">
                  <div className="flex items-center gap-2 mb-3">
                    <Code className="w-5 h-5 text-primary" />
                    <h4 className="font-semibold text-base-content">Skills</h4>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {user.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="badge badge-primary badge-outline text-xs sm:text-sm px-3 py-2"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Profile Stats */}
        <div className="mb-6 sm:mb-8">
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

        {/* Theme Selector Section */}
        <div className="card bg-base-200 shadow-xl border border-base-300 mb-6 sm:mb-8">
          <div className="card-body p-4 sm:p-6">
            <h2 className="flex items-center gap-2 text-xl sm:text-2xl font-bold text-base-content mb-3 sm:mb-4">
              <Palette className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
              Theme Customization
            </h2>
            <p className="text-base-content/60 mb-4 sm:mb-6 text-sm sm:text-base">
              Switch between light and dark themes to personalize your experience
            </p>
            <div className="bg-base-100 p-3 sm:p-4 rounded-lg border border-base-300">
              <p className="text-xs sm:text-sm text-base-content/70 mb-2">Current theme settings</p>
              <div className="flex items-center gap-2 text-base-content">
                <span className="text-xl">🎨</span>
                <span className="text-sm sm:text-base font-medium">
                  Light & Dark mode available
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Account Settings */}
        <AccountSettings settings={accountSettingsData} onSettingClick={handleSettingClick} />
      </div>

      {/* Edit Profile Modal */}
      {isEditModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-base-200 rounded-lg shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-base-300">
            {/* Modal Header */}
            <div className="sticky top-0 bg-base-200 border-b border-base-300 px-6 py-4 flex items-center justify-between z-10">
              <h2 className="text-2xl font-bold text-base-content flex items-center gap-2">
                <Edit className="w-6 h-6 text-primary" />
                Edit Profile
              </h2>
              <button
                onClick={() => setIsEditModalOpen(false)}
                className="btn btn-ghost btn-sm btn-circle"
                disabled={isSaving}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <form onSubmit={handleSaveProfile} className="p-6 space-y-6">
              {/* Profile Image Section */}
              <div className="card bg-base-100 border border-base-300 p-6">
                <h3 className="text-lg font-semibold text-base-content mb-4 flex items-center gap-2">
                  <Camera className="w-5 h-5 text-primary" />
                  Profile Image
                </h3>
                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <div className="avatar">
                    <div className="w-24 h-24 rounded-full ring-2 ring-primary/20 ring-offset-2 ring-offset-base-100">
                      {getImageUrl(imagePreview) ? (
                        <img
                          src={getImageUrl(imagePreview)!}
                          alt="Profile"
                          className="object-cover rounded-full"
                        />
                      ) : (
                        <div className="w-full h-full bg-linear-to-br from-primary/30 to-secondary/30 flex items-center justify-center text-3xl font-bold text-primary rounded-full">
                          {getInitials(formData.firstName, formData.lastName, user?.username)}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="btn btn-primary btn-sm gap-2">
                      <Upload className="w-4 h-4" />
                      Upload New Image
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                        disabled={isUploadingImage}
                      />
                    </label>
                    {imagePreview && (
                      <button
                        type="button"
                        onClick={handleImageDelete}
                        disabled={isUploadingImage}
                        className="btn btn-error btn-sm gap-2"
                      >
                        <Trash2 className="w-4 h-4" />
                        Delete Image
                      </button>
                    )}
                    {isUploadingImage && (
                      <div className="flex items-center gap-2 text-sm text-base-content/60">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Processing...
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Basic Information */}
              <div className="card bg-base-100 border border-base-300 p-6">
                <h3 className="text-lg font-semibold text-base-content mb-4">Basic Information</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    type="text"
                    name="firstName"
                    placeholder="First Name *"
                    value={formData.firstName || ''}
                    onChange={(e) => handleInputChange('firstName', e.target.value)}
                    required
                    fullWidth
                    leftIcon={<User className="w-5 h-5" />}
                  />
                  <Input
                    type="text"
                    name="lastName"
                    placeholder="Last Name *"
                    value={formData.lastName || ''}
                    onChange={(e) => handleInputChange('lastName', e.target.value)}
                    required
                    fullWidth
                    leftIcon={<User className="w-5 h-5" />}
                  />
                  <div className="sm:col-span-2">
                    <Input
                      type="tel"
                      name="phoneNumber"
                      placeholder="Phone Number"
                      value={formData.phoneNumber || ''}
                      onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
                      fullWidth
                      leftIcon={<Phone className="w-5 h-5" />}
                    />
                  </div>
                  {/* Bio Section with Icon Overlay Styles referred from Input.tsx */}
                  <div className="sm:col-span-2">
                    <div className="relative">
                      <div className="absolute left-3 top-3 text-(--text-tertiary)">
                        <FileText className="w-5 h-5" />
                      </div>
                      <textarea
                        value={formData.bio || ''}
                        onChange={(e) => handleInputChange('bio', e.target.value)}
                        className="px-4 py-2.5 bg-(--input-background) border border-(--input-border) text-(--text-primary) placeholder:text-(--input-placeholder) h-24 w-full pl-11 rounded-lg focus:outline-none focus:ring-2 focus:ring-(--color-primary) focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed"
                        placeholder="Bio - Tell us about yourself..."
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Professional Information */}
              <div className="card bg-base-100 border border-base-300 p-6">
                <h3 className="text-lg font-semibold text-base-content mb-4 flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-primary" />
                  Professional Information
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    type="text"
                    name="jobTitle"
                    placeholder="Job Title (e.g., Software Engineer)"
                    value={formData.jobTitle || ''}
                    onChange={(e) => handleInputChange('jobTitle', e.target.value)}
                    fullWidth
                    leftIcon={<Briefcase className="w-5 h-5" />}
                  />
                  <Input
                    type="text"
                    name="company"
                    placeholder="Company Name"
                    value={formData.company || ''}
                    onChange={(e) => handleInputChange('company', e.target.value)}
                    fullWidth
                    leftIcon={<Briefcase className="w-5 h-5" />}
                  />
                  <div className="sm:col-span-2">
                    <div className="flex gap-2">
                      <Input
                        type="text"
                        name="skillInput"
                        placeholder="Add a skill and press Enter"
                        value={skillInput}
                        onChange={(e) => setSkillInput(e.target.value)}
                        onKeyPress={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleAddSkill();
                          }
                        }}
                        fullWidth
                        leftIcon={<Code className="w-5 h-5" />}
                      />
                      <button
                        type="button"
                        onClick={handleAddSkill}
                        className="btn btn-primary shrink-0"
                      >
                        Add
                      </button>
                    </div>
                    {formData.skills && formData.skills.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-3">
                        {formData.skills.map((skill, index) => (
                          <span key={index} className="badge badge-primary badge-lg gap-2">
                            {skill}
                            <button
                              type="button"
                              onClick={() => handleRemoveSkill(index)}
                              className="hover:text-error"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Location & Web Presence */}
              <div className="card bg-base-100 border border-base-300 p-6">
                <h3 className="text-lg font-semibold text-base-content mb-4 flex items-center gap-2">
                  <Globe className="w-5 h-5 text-primary" />
                  Location & Web Presence
                </h3>
                <div className="grid grid-cols-1 gap-4">
                  <Input
                    type="text"
                    name="location"
                    placeholder="Location (e.g., City, Country)"
                    value={formData.location || ''}
                    onChange={(e) => handleInputChange('location', e.target.value)}
                    fullWidth
                    leftIcon={<MapPin className="w-5 h-5" />}
                  />
                  <Input
                    type="url"
                    name="website"
                    placeholder="Website (e.g., https://yourwebsite.com)"
                    value={formData.website || ''}
                    onChange={(e) => handleInputChange('website', e.target.value)}
                    fullWidth
                    leftIcon={<Globe className="w-5 h-5" />}
                  />
                  <Input
                    type="text"
                    name="githubProfile"
                    placeholder="GitHub (username or https://github.com/username)"
                    value={formData.githubProfile || ''}
                    onChange={(e) => handleInputChange('githubProfile', e.target.value)}
                    fullWidth
                    leftIcon={<Github className="w-5 h-5" />}
                  />
                  <Input
                    type="text"
                    name="linkedinProfile"
                    placeholder="LinkedIn (username or https://linkedin.com/in/username)"
                    value={formData.linkedinProfile || ''}
                    onChange={(e) => handleInputChange('linkedinProfile', e.target.value)}
                    fullWidth
                    leftIcon={<Linkedin className="w-5 h-5" />}
                  />
                </div>
              </div>

              {/* Form Actions */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-base-300">
                <button type="submit" disabled={isSaving} className="btn btn-primary flex-1 gap-2">
                  {isSaving ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="w-5 h-5" />
                      Save Changes
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  disabled={isSaving}
                  className="btn btn-outline flex-1"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
