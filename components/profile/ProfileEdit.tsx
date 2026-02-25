'use client';

import React from 'react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import Chip from '@/components/ui/Chip';
import {
  X,
  Upload,
  Trash2,
  Save,
  Camera,
  User,
  Phone,
  FileText,
  Briefcase,
  Code,
  Globe,
  MapPin,
  Github,
  Linkedin,
  Loader2,
  Edit,
} from 'lucide-react';
import { getImageUrl, getInitials, getImageAcceptTypes } from '@/lib/utils/helpers';
import { type UpdateUserData } from '@/lib/api/services/user.service';

interface ProfileEditProps {
  isOpen: boolean;
  user: {
    username?: string;
    firstName?: string;
    lastName?: string;
  } | null;
  formData: UpdateUserData;
  isSaving: boolean;
  isUploadingImage: boolean;
  imagePreview: string | null;
  skillInput: string;
  setSkillInput: (value: string) => void;
  onClose: () => void;
  onSave: (e: React.FormEvent) => void;
  onInputChange: (field: keyof UpdateUserData, value: string | null) => void;
  onAddSkill: () => void;
  onRemoveSkill: (index: number) => void;
  onImageUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onImageDelete: () => void;
}

export default function ProfileEditModal({
  isOpen,
  user,
  formData,
  isSaving,
  isUploadingImage,
  imagePreview,
  skillInput,
  setSkillInput,
  onClose,
  onSave,
  onInputChange,
  onAddSkill,
  onRemoveSkill,
  onImageUpload,
  onImageDelete,
}: ProfileEditProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-base-200 rounded-lg shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-base-300">
        {/* Modal Header */}
        <div className="sticky top-0 bg-base-200 px-6 py-4 flex items-center justify-between z-10">
          <h2 className="text-2xl font-bold text-base-content flex items-center gap-2">
            <Edit className="w-6 h-6 text-primary" />
            Edit Profile
          </h2>
          <Button onClick={onClose} variant="ghost" size="icon" disabled={isSaving}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Modal Body */}
        <form onSubmit={onSave} className="px-4 pb-4">
          {/* Unified Card Container */}
          <div className="card bg-base-100 border border-base-300 px-4 py-5 space-y-6 rounded-2xl">
            {/* Profile Image Section */}
            <div>
              <h3 className="text-lg font-semibold text-base-content mb-4 flex items-center gap-2">
                <Camera className="w-5 h-5 text-primary" />
                Profile Image
              </h3>
              <div className="flex flex-col items-center gap-4">
                <div className="avatar">
                  <div className="w-24 h-24 rounded-full border-3 border-img">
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
                <div className="flex flex-row flex-wrap justify-center gap-2">
                  <input
                    type="file"
                    id="profileImageUpload"
                    accept={getImageAcceptTypes()}
                    onChange={onImageUpload}
                    className="hidden"
                    disabled={isUploadingImage}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    iconLeft={<Upload className="w-4 h-4" />}
                    disabled={isUploadingImage}
                    onClick={() => document.getElementById('profileImageUpload')?.click()}
                  >
                    Upload New
                  </Button>
                  {imagePreview && (
                    <Button
                      type="button"
                      onClick={onImageDelete}
                      disabled={isUploadingImage}
                      variant="danger"
                      size="sm"
                      className="border border-error"
                      iconLeft={<Trash2 className="w-4 h-4" />}
                    >
                      Delete Image
                    </Button>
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
            <div>
              <h3 className="text-lg font-semibold text-base-content mb-4">Basic Information</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  type="text"
                  name="firstName"
                  placeholder="John"
                  label="First Name"
                  labelInline
                  value={formData.firstName || ''}
                  onChange={(e) => onInputChange('firstName', e.target.value)}
                  required
                  fullWidth
                  leftIcon={<User className="w-5 h-5" />}
                />
                <Input
                  type="text"
                  name="lastName"
                  placeholder="Doe"
                  value={formData.lastName || ''}
                  label="Last Name"
                  labelInline
                  onChange={(e) => onInputChange('lastName', e.target.value)}
                  required
                  fullWidth
                  leftIcon={<User className="w-5 h-5" />}
                />
                <div className="">
                  <Input
                    type="tel"
                    name="phoneNumber"
                    placeholder="Phone Number"
                    label="Phone No."
                    labelInline
                    value={formData.phoneNumber || ''}
                    onChange={(e) => onInputChange('phoneNumber', e.target.value)}
                    fullWidth
                    leftIcon={<Phone className="w-5 h-5" />}
                  />
                </div>
                {/* Bio Section with Icon Overlay Styles referred from Input.tsx */}
                <div className="sm:col-span-2">
                  <div className="relative">
                    <div className="absolute left-3 top-3 text-base-content/60">
                      <FileText className="w-5 h-5" />
                    </div>
                    <textarea
                      value={formData.bio || ''}
                      onChange={(e) => onInputChange('bio', e.target.value)}
                      className="px-4 py-2.5 bg-base-200 border border-[rgb(var(--border))] text-base-content placeholder:text-base-content/50 h-24 w-full pl-11 rounded-lg focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))] focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed"
                      placeholder="Bio - Tell us about yourself..."
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Professional Information */}
            <div>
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
                  onChange={(e) => onInputChange('jobTitle', e.target.value)}
                  fullWidth
                  leftIcon={<Briefcase className="w-5 h-5" />}
                />
                <Input
                  type="text"
                  name="company"
                  placeholder="Company Name"
                  value={formData.company || ''}
                  onChange={(e) => onInputChange('company', e.target.value)}
                  fullWidth
                  leftIcon={<Briefcase className="w-5 h-5" />}
                />
                <div className="sm:col-span-2">
                  <div className="flex gap-2">
                    <Input
                      type="text"
                      name="skillInput"
                      label="Technical Skills"
                      labelInline
                      placeholder="Add a skill and press Enter"
                      value={skillInput}
                      onChange={(e) => setSkillInput(e.target.value)}
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          onAddSkill();
                        }
                      }}
                      fullWidth
                      leftIcon={<Code className="w-5 h-5" />}
                    />
                    <Button type="button" onClick={onAddSkill} variant="outline">
                      Add
                    </Button>
                  </div>
                  {formData.skills && formData.skills.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {formData.skills.map((skill, index) => (
                        <Chip
                          key={index}
                          variant="primary"
                          size="md"
                          onRemove={() => onRemoveSkill(index)}
                        >
                          {skill}
                        </Chip>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Location & Web Presence */}
            <div>
              <h3 className="text-lg font-semibold text-base-content mb-4 flex items-center gap-2">
                <Globe className="w-5 h-5 text-primary" />
                Location & Web Presence
              </h3>
              <div className="grid grid-cols-1 gap-4">
                <Input
                  type="text"
                  name="location"
                  placeholder="City, Country"
                  value={formData.location || ''}
                  onChange={(e) => onInputChange('location', e.target.value)}
                  fullWidth
                  label="Location"
                  labelInline
                  leftIcon={<MapPin className="w-5 h-5" />}
                />
                <Input
                  type="url"
                  name="website"
                  placeholder="https://yourwebsite.com"
                  value={formData.website || ''}
                  onChange={(e) => onInputChange('website', e.target.value)}
                  fullWidth
                  label="Website"
                  labelInline
                  leftIcon={<Globe className="w-5 h-5" />}
                />
                <Input
                  type="text"
                  name="githubProfile"
                  placeholder="username or https://github.com/username"
                  value={formData.githubProfile || ''}
                  onChange={(e) => onInputChange('githubProfile', e.target.value)}
                  fullWidth
                  label="GitHub"
                  labelInline
                  leftIcon={<Github className="w-5 h-5" />}
                />
                <Input
                  type="text"
                  name="linkedinProfile"
                  placeholder="username or https://linkedin.com/in/username"
                  value={formData.linkedinProfile || ''}
                  onChange={(e) => onInputChange('linkedinProfile', e.target.value)}
                  fullWidth
                  label="LinkedIn"
                  labelInline
                  leftIcon={<Linkedin className="w-5 h-5" />}
                />
              </div>
            </div>
            {/* Form Actions */}
            <div className="flex flex-col sm:flex-row gap-3 justify-end">
              <Button
                type="submit"
                disabled={isSaving}
                variant="primary"
                loading={isSaving}
                iconLeft={!isSaving ? <Save className="w-5 h-5" /> : undefined}
              >
                {isSaving ? 'Saving...' : 'Save Changes'}
              </Button>
              <Button type="button" onClick={onClose} disabled={isSaving} variant="outline">
                Cancel
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
