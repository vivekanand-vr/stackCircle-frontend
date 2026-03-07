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
import { useAnnouncementModal } from '@/hooks';
import LoadingSpinner from '@/components/LoadingSpinner';
import Navbar from '@/components/layout/Navbar';
import { SystemAnnouncementViewModal } from '@/components/notifications/SystemAnnouncementViewModal';

export default function AuthenticatedLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAuth();
  const { selectedAnnouncement, isOpen, closeAnnouncement, subscribe } = useAnnouncementModal();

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
      <Navbar />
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
    </div>
  );
}
