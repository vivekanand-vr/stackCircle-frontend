/**
 * BadgeFormModal Component
 *
 * Modal for creating or editing badges
 */

'use client';

import { useState, useEffect } from 'react';
import { X, Upload, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import {
  Badge as BadgeType,
  BadgeTier,
  BadgeRequirementType,
  CreateBadgeData,
  UpdateBadgeData,
} from '@/lib/types/badge.types';
import { BadgeService } from '@/lib/api/services/badge.service';
import { toast } from '@/lib/utils/toast';
import { getImageUrl } from '@/lib/utils/helpers';

interface BadgeFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CreateBadgeData | UpdateBadgeData) => Promise<void>;
  badge?: BadgeType | null;
  isSubmitting: boolean;
}

export default function BadgeFormModal({
  isOpen,
  onClose,
  onSubmit,
  badge,
  isSubmitting,
}: BadgeFormModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    icon: '',
    tier: BadgeTier.BRONZE,
    requirementType: 'posts' as BadgeRequirementType,
    requirementCount: 1,
    isActive: true,
  });

  const [iconFile, setIconFile] = useState<File | null>(null);
  const [iconPreview, setIconPreview] = useState<string>('');
  const [isUploadingIcon, setIsUploadingIcon] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (badge) {
      setFormData({
        name: badge.name,
        description: badge.description,
        icon: badge.icon || '',
        tier: badge.tier,
        requirementType: badge.requirement.type,
        requirementCount: badge.requirement.count,
        isActive: badge.isActive,
      });
      if (badge.icon) {
        const imageUrl = getImageUrl(badge.icon);
        if (imageUrl) {
          setIconPreview(imageUrl);
        }
      }
    } else {
      setFormData({
        name: '',
        description: '',
        icon: '',
        tier: BadgeTier.BRONZE,
        requirementType: 'posts',
        requirementCount: 1,
        isActive: true,
      });
      setIconPreview('');
    }
    setIconFile(null);
    setErrors({});
  }, [badge, isOpen]);

  const handleIconChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        toast.error('Invalid file', 'Please select an image file');
        return;
      }
      if (file.size > 2 * 1024 * 1024) {
        toast.error('File too large', 'Icon must be less than 2MB');
        return;
      }
      setIconFile(file);
      setIconPreview(URL.createObjectURL(file));
    }
  };

  const handleRemoveIcon = async () => {
    if (formData.icon && badge) {
      // If editing an existing badge with an icon, delete it from server
      try {
        setIsUploadingIcon(true);
        await BadgeService.deleteBadgeIcon(formData.icon);
        toast.success('Icon removed', 'Badge icon has been removed');
      } catch (error) {
        console.error('Failed to delete icon:', error);
        toast.error('Delete failed', 'Failed to delete badge icon');
      } finally {
        setIsUploadingIcon(false);
      }
    }

    // Clear local state
    setFormData({ ...formData, icon: '' });
    setIconFile(null);
    setIconPreview('');
  };

  const uploadIcon = async (): Promise<string | undefined> => {
    if (!iconFile) return formData.icon || undefined;

    try {
      setIsUploadingIcon(true);

      // If editing and there's an existing icon, update it; otherwise upload new
      if (badge && formData.icon) {
        const iconUrl = await BadgeService.updateBadgeIcon(iconFile, formData.icon);
        return iconUrl;
      } else {
        const iconUrl = await BadgeService.uploadBadgeIcon(iconFile);
        return iconUrl;
      }
    } catch (error) {
      console.error('Failed to upload icon:', error);
      toast.error('Upload failed', 'Failed to upload badge icon');
      throw error;
    } finally {
      setIsUploadingIcon(false);
    }
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Badge name is required';
    } else if (formData.name.length < 3) {
      newErrors.name = 'Name must be at least 3 characters';
    } else if (formData.name.length > 100) {
      newErrors.name = 'Name must not exceed 100 characters';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    } else if (formData.description.length < 10) {
      newErrors.description = 'Description must be at least 10 characters';
    } else if (formData.description.length > 500) {
      newErrors.description = 'Description must not exceed 500 characters';
    }

    if (formData.requirementCount < 1) {
      newErrors.requirementCount = 'Requirement count must be at least 1';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    try {
      const iconUrl = await uploadIcon();

      const data: CreateBadgeData | UpdateBadgeData = {
        name: formData.name.trim(),
        description: formData.description.trim(),
        icon: iconUrl,
        tier: formData.tier,
        requirement: {
          type: formData.requirementType,
          count: formData.requirementCount,
        },
        ...(badge && { isActive: formData.isActive }),
      };

      await onSubmit(data);
      onClose();
    } catch (error) {
      // Error handling is done in the hook
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <div className="bg-base-100 rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-base-300">
          <h2 className="text-2xl font-bold text-base-content">
            {badge ? 'Edit Badge' : 'Create New Badge'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-base-200 rounded-lg transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5 text-base-content/60" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Icon Upload */}
          <div>
            <label className="block text-sm font-medium text-base-content mb-2">Badge Icon</label>
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-full bg-base-200 border-2 border-base-300 flex items-center justify-center overflow-hidden">
                {iconPreview ? (
                  <img
                    src={iconPreview}
                    alt="Icon preview"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Upload className="w-8 h-8 text-base-content/40" />
                )}
              </div>
              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-2">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleIconChange}
                    className="hidden"
                    id="icon-upload"
                    disabled={isUploadingIcon}
                  />
                  <label
                    htmlFor="icon-upload"
                    className={`inline-flex items-center gap-2 px-4 py-2 bg-base-200 hover:bg-base-300 rounded-lg cursor-pointer transition-colors ${
                      isUploadingIcon ? 'opacity-50 cursor-not-allowed' : ''
                    }`}
                  >
                    <Upload className="w-4 h-4" />
                    <span className="text-sm font-medium">Choose Icon</span>
                  </label>
                  {iconPreview && (
                    <button
                      type="button"
                      onClick={handleRemoveIcon}
                      disabled={isUploadingIcon}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-error/10 hover:bg-error/20 text-error rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <X className="w-4 h-4" />
                      <span className="text-sm font-medium">Remove</span>
                    </button>
                  )}
                </div>
                <p className="text-xs text-base-content/60">
                  PNG, JPG, GIF or WebP. Max 2MB. Icons are resized to 128x128 pixels.
                </p>
              </div>
            </div>
          </div>

          {/* Name */}
          <div>
            <Input
              label="Badge Name"
              value={formData.name}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setFormData({ ...formData, name: e.target.value })
              }
              placeholder="e.g., First Post, Super Contributor"
              error={errors.name}
              required
            />
          </div>

          {/* Description */}
          <div>
            <label
              htmlFor="description"
              className="block text-sm font-medium text-base-content mb-2"
            >
              Description <span className="text-error">*</span>
            </label>
            <textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Describe what this badge represents..."
              rows={4}
              className={`w-full px-4 py-2 bg-base-200 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-base-content ${
                errors.description ? 'border-error' : 'border-base-300'
              }`}
              required
            />
            {errors.description && <p className="text-error text-sm mt-1">{errors.description}</p>}
          </div>

          {/* Tier */}
          <div>
            <label htmlFor="tier" className="block text-sm font-medium text-base-content mb-2">
              Tier <span className="text-error">*</span>
            </label>
            <select
              id="tier"
              value={formData.tier}
              onChange={(e) => setFormData({ ...formData, tier: e.target.value as BadgeTier })}
              className="w-full px-4 py-2 bg-base-200 border border-base-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-base-content"
              required
            >
              <option value={BadgeTier.BRONZE}>Bronze</option>
              <option value={BadgeTier.SILVER}>Silver</option>
              <option value={BadgeTier.GOLD}>Gold</option>
              <option value={BadgeTier.PLATINUM}>Platinum</option>
            </select>
          </div>

          {/* Requirement */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="requirementType"
                className="block text-sm font-medium text-base-content mb-2"
              >
                Requirement Type <span className="text-error">*</span>
              </label>
              <select
                id="requirementType"
                value={formData.requirementType}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    requirementType: e.target.value as BadgeRequirementType,
                  })
                }
                className="w-full px-4 py-2 bg-base-200 border border-base-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-base-content"
                required
              >
                <option value="posts">Posts</option>
                <option value="reputation">Reputation</option>
                <option value="likes">Likes</option>
                <option value="followers">Followers</option>
              </select>
            </div>

            <div>
              <Input
                label="Count"
                type="number"
                value={formData.requirementCount}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setFormData({ ...formData, requirementCount: parseInt(e.target.value) || 1 })
                }
                min={1}
                error={errors.requirementCount}
                required
              />
            </div>
          </div>

          {/* Active Toggle (only for edit) */}
          {badge && (
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="isActive"
                checked={formData.isActive}
                onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                className="w-4 h-4 text-primary bg-base-200 border-base-300 rounded focus:ring-2 focus:ring-primary"
              />
              <label htmlFor="isActive" className="text-sm font-medium text-base-content">
                Active (users can earn this badge)
              </label>
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-4">
            <Button
              variant="ghost"
              onClick={onClose}
              disabled={isSubmitting || isUploadingIcon}
              type="button"
            >
              Cancel
            </Button>
            <Button variant="primary" type="submit" disabled={isSubmitting || isUploadingIcon}>
              {isSubmitting || isUploadingIcon ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  {isUploadingIcon ? 'Uploading...' : 'Saving...'}
                </>
              ) : (
                <>{badge ? 'Update Badge' : 'Create Badge'}</>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
