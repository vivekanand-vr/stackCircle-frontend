/**
 * useBadgeIcon Hook
 *
 * Manages badge icon upload, update, and removal logic
 */

import { useState, useCallback, useEffect } from 'react';
import { BadgeService } from '@/lib/api/services/badge.service';
import { toast } from '@/lib/utils/toast';
import { getImageUrl } from '@/lib/utils/helpers';
import type { Badge } from '@/lib/types/badge.types';

interface UseBadgeIconProps {
  badge?: Badge | null;
  isOpen?: boolean;
}

interface UseBadgeIconReturn {
  iconFile: File | null;
  iconPreview: string;
  isUploadingIcon: boolean;
  currentIconUrl: string;
  handleIconChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleRemoveIcon: () => Promise<void>;
  uploadIcon: () => Promise<string | null>;
  resetIcon: () => void;
}

export function useBadgeIcon({ badge, isOpen }: UseBadgeIconProps = {}): UseBadgeIconReturn {
  const [iconFile, setIconFile] = useState<File | null>(null);
  const [iconPreview, setIconPreview] = useState<string>('');
  const [isUploadingIcon, setIsUploadingIcon] = useState(false);
  const [currentIconUrl, setCurrentIconUrl] = useState<string>('');

  // Initialize icon preview when badge changes or modal opens
  useEffect(() => {
    if (badge?.icon) {
      const imageUrl = getImageUrl(badge.icon);
      if (imageUrl) {
        setIconPreview(imageUrl);
        setCurrentIconUrl(badge.icon);
      }
    } else {
      setIconPreview('');
      setCurrentIconUrl('');
    }
    setIconFile(null);
  }, [badge, isOpen]);

  /**
   * Handle icon file selection
   */
  const handleIconChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        toast.error('Invalid file', 'Please select an image file');
        return;
      }

      // Validate file size (2MB max)
      if (file.size > 2 * 1024 * 1024) {
        toast.error('File too large', 'Icon must be less than 2MB');
        return;
      }

      setIconFile(file);
      setIconPreview(URL.createObjectURL(file));
    }
  }, []);

  /**
   * Remove badge icon
   * If editing existing badge with icon, delete from server
   */
  const handleRemoveIcon = useCallback(async () => {
    if (currentIconUrl && badge) {
      try {
        setIsUploadingIcon(true);
        await BadgeService.deleteBadgeIcon(currentIconUrl);
        toast.success('Icon removed', 'Badge icon has been removed');
      } catch (error) {
        console.error('Failed to delete icon:', error);
        toast.error('Delete failed', 'Failed to delete badge icon');
        throw error;
      } finally {
        setIsUploadingIcon(false);
      }
    }

    // Clear local state
    setCurrentIconUrl('');
    setIconFile(null);
    setIconPreview('');
  }, [currentIconUrl, badge]);

  /**
   * Upload or update badge icon
   * Returns the icon URL or null if no icon
   */
  const uploadIcon = useCallback(async (): Promise<string | null> => {
    // If no new file selected, return current icon URL or null
    if (!iconFile) {
      return currentIconUrl || null;
    }

    try {
      setIsUploadingIcon(true);

      let iconUrl: string;

      // If editing and there's an existing icon, update it; otherwise upload new
      if (badge && currentIconUrl) {
        iconUrl = await BadgeService.updateBadgeIcon(iconFile, currentIconUrl);
      } else {
        iconUrl = await BadgeService.uploadBadgeIcon(iconFile);
      }

      setCurrentIconUrl(iconUrl);
      return iconUrl;
    } catch (error) {
      console.error('Failed to upload icon:', error);
      toast.error('Upload failed', 'Failed to upload badge icon');
      throw error;
    } finally {
      setIsUploadingIcon(false);
    }
  }, [iconFile, currentIconUrl, badge]);

  /**
   * Reset icon state (useful for closing modal)
   */
  const resetIcon = useCallback(() => {
    setIconFile(null);
    setIconPreview('');
    setCurrentIconUrl('');
    setIsUploadingIcon(false);
  }, []);

  return {
    iconFile,
    iconPreview,
    isUploadingIcon,
    currentIconUrl,
    handleIconChange,
    handleRemoveIcon,
    uploadIcon,
    resetIcon,
  };
}
