/**
 * Authenticated Layout
 *
 * Centralized authentication guard for all protected routes
 * Redirects to /login if user is not authenticated
 * Includes persistent Navbar across all authenticated pages
 */

'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/context/AuthContext';
import { useAnnouncementModal, useThemeCustomizer } from '@/hooks';
import LoadingSpinner from '@/components/LoadingSpinner';
import Navbar from '@/components/layout/Navbar';
import { SystemAnnouncementViewModal } from '@/components/notifications/SystemAnnouncementViewModal';
import ThemeCustomizer from '@/components/theme/ThemeCustomizer';

export default function AuthenticatedLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAuth();
  const { selectedAnnouncement, isOpen, closeAnnouncement, subscribe } = useAnnouncementModal();
  const themeCustomizer = useThemeCustomizer();

  // Subscribe to modal state changes
  useEffect(() => {
    return subscribe();
  }, [subscribe]);

  useEffect(() => {
    // Only redirect after auth state is determined
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, isLoading, router]);

  // Show loading state while checking authentication
  if (isLoading) {
    return <LoadingSpinner message="Authenticating..." />;
  }

  // Don't render protected content if not authenticated
  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-base-200">
      <Navbar onOpenThemeCustomizer={themeCustomizer.openCustomizer} />
      {children}

      {/* System Announcement Modal */}
      {selectedAnnouncement && (
        <SystemAnnouncementViewModal
          isOpen={isOpen}
          onClose={closeAnnouncement}
          message={selectedAnnouncement.message}
          createdAt={selectedAnnouncement.createdAt}
          senderName={
            selectedAnnouncement.sender.firstName && selectedAnnouncement.sender.lastName
              ? `${selectedAnnouncement.sender.firstName} ${selectedAnnouncement.sender.lastName}`
              : selectedAnnouncement.sender.username
          }
        />
      )}
      {/* Theme Customizer Modal */}
      <ThemeCustomizer
        isOpen={themeCustomizer.isOpen}
        onClose={themeCustomizer.closeCustomizer}
        activeTab={themeCustomizer.activeTab}
        setActiveTab={themeCustomizer.setActiveTab}
        editingTheme={themeCustomizer.editingTheme}
        editMode={themeCustomizer.editMode}
        setEditMode={themeCustomizer.setEditMode}
        colorTheme={themeCustomizer.colorTheme}
        presetThemes={themeCustomizer.presetThemes}
        isCustomTheme={themeCustomizer.isCustomTheme}
        handlePresetSelect={themeCustomizer.handlePresetSelect}
        handleColorChange={themeCustomizer.handleColorChange}
        handleApplyCustom={themeCustomizer.handleApplyCustom}
        handleReset={themeCustomizer.handleReset}
      />
    </div>
  );
}
