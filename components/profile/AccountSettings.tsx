'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { LucideIcon, Settings, Trash2, Shield, Award, Megaphone } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { ConfirmationModal } from '@/components/ConfirmationModal';
import { SystemAnnouncementModal } from '@/components/notifications/SystemAnnouncementModal';
import { useSystemAnnouncement } from '@/hooks';
import { toast } from '@/lib/utils/toast';

export interface SettingOption {
  id: string;
  label: string;
  icon: LucideIcon;
  description?: string;
}

export interface AccountSettingsProps {
  settings: SettingOption[];
  onSettingClick?: (settingId: string) => void;
  onDeleteAccount?: () => Promise<void>;
  isSystemUser?: boolean;
}

function AccountSettings({
  settings,
  onSettingClick,
  onDeleteAccount,
  isSystemUser = false,
}: AccountSettingsProps) {
  const router = useRouter();
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // System announcement hook
  const {
    isModalOpen: isAnnouncementModalOpen,
    openModal: openAnnouncementModal,
    closeModal: closeAnnouncementModal,
    message: announcementMessage,
    error: announcementError,
    isSubmitting: isSubmittingAnnouncement,
    characterCount,
    maxLength,
    minLength,
    handleMessageChange,
    handleSubmit: handleAnnouncementSubmit,
  } = useSystemAnnouncement();

  const handleSettingSelection = (settingId: string) => {
    if (onSettingClick) {
      onSettingClick(settingId);
      return;
    }

    toast.message('This feature is not implemented yet.');
  };

  const handleDeleteAccount = async () => {
    if (!onDeleteAccount) return;

    setIsDeleting(true);
    try {
      await onDeleteAccount();
    } catch (error) {
      setIsDeleting(false);
      // Error handling is done in the parent component
    }
  };

  return (
    <>
      <div className="card bg-base-200 shadow-xl border border-base-300 rounded-2xl">
        <div className="card-body p-4 sm:p-6">
          <h2 className="flex items-center gap-2 text-xl sm:text-2xl font-bold text-base-content mb-3 sm:mb-4">
            <Settings className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
            Account Settings
          </h2>
          <div className="">
            {/* System User - System Announcement */}
            {isSystemUser && (
              <Button
                onClick={openAnnouncementModal}
                variant="ghost"
                className="justify-start w-full gap-3 border border-transparent hover:border-primary/30 hover:bg-primary/5 text-left h-auto py-3"
              >
                <Megaphone className="w-5 h-5 text-primary shrink-0" />
                <div className="flex flex-col items-start flex-1 min-w-0">
                  <span className="text-sm sm:text-base font-medium text-base-content">
                    System Announcement
                  </span>
                  <span className="text-xs text-base-content/60 truncate w-full">
                    Send notifications to all users
                  </span>
                </div>
              </Button>
            )}

            {/* System User - Reports, Badges */}
            {isSystemUser && (
              <Button
                onClick={() => router.push('/reports')}
                variant="ghost"
                className="justify-start w-full gap-3 border border-transparent hover:border-gray-300 dark:hover:border-gray-700 text-left h-auto py-3"
              >
                <Shield className="w-5 h-5 text-primary shrink-0" />
                <div className="flex flex-col items-start flex-1 min-w-0">
                  <span className="text-sm sm:text-base font-medium text-base-content">
                    Reports
                  </span>
                  <span className="text-xs text-base-content/60 truncate w-full">
                    Manage and review reported content
                  </span>
                </div>
              </Button>
            )}
            {isSystemUser && (
              <Button
                onClick={() => router.push('/badges')}
                variant="ghost"
                className="justify-start w-full gap-3 border border-transparent hover:border-gray-300 dark:hover:border-gray-700 text-left h-auto py-3"
              >
                <Award className="w-5 h-5 text-primary shrink-0" />
                <div className="flex flex-col items-start flex-1 min-w-0">
                  <span className="text-sm sm:text-base font-medium text-base-content">Badges</span>
                  <span className="text-xs text-base-content/60 truncate w-full">
                    Manage and review badges
                  </span>
                </div>
              </Button>
            )}

            {settings.map((setting) => {
              const Icon = setting.icon;
              return (
                <Button
                  key={setting.id}
                  onClick={() => handleSettingSelection(setting.id)}
                  variant="ghost"
                  className="justify-start w-full gap-3 border border-transparent hover:border-gray-300 dark:hover:border-gray-700 text-left h-auto py-3"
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
                </Button>
              );
            })}

            {/* Delete Account Button */}
            <Button
              onClick={() => setIsDeleteModalOpen(true)}
              variant="ghost"
              className="justify-start w-full gap-3 border border-transparent hover:border-error hover:bg-error/10 text-left h-auto py-3 group"
            >
              <Trash2 className="w-5 h-5 text-error shrink-0" />
              <div className="flex flex-col items-start flex-1 min-w-0">
                <span className="text-sm sm:text-base font-medium text-error">Delete Account</span>
                <span className="text-xs text-base-content/60 truncate w-full">
                  Permanently delete your account and all data
                </span>
              </div>
            </Button>
          </div>
        </div>
      </div>

      {/* Delete Account Confirmation Modal */}
      <ConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDeleteAccount}
        title="Delete Account"
        description="Are you sure you want to delete your account? This action cannot be undone. All your posts, comments, and profile data will be permanently deleted."
        confirmText="Delete Account"
        cancelText="Cancel"
        variant="danger"
        icon={<Trash2 className="w-5 h-5" />}
        isLoading={isDeleting}
      />

      {/* System Announcement Modal */}
      {isSystemUser && (
        <SystemAnnouncementModal
          isOpen={isAnnouncementModalOpen}
          onClose={closeAnnouncementModal}
          message={announcementMessage}
          error={announcementError}
          isSubmitting={isSubmittingAnnouncement}
          characterCount={characterCount}
          maxLength={maxLength}
          minLength={minLength}
          onMessageChange={handleMessageChange}
          onSubmit={handleAnnouncementSubmit}
        />
      )}
    </>
  );
}

export default AccountSettings;
