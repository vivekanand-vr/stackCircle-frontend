/**
 * Navbar Component
 * Main navigation bar with profile dropdown
 */

'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/context/AuthContext';
import { useTheme } from '@/lib/context/ThemeContext';
import { useNotifications, useTour, useOnClickOutside } from '@/hooks';
import { useNotificationSocket } from '@/lib/context/NotificationContext';
import { getImageUrl } from '@/lib/utils/helpers';
import { Button } from '@/components/ui/Button';
import { Sun, Moon, Users, Bell, Palette } from 'lucide-react';
import { getInitials } from '@/lib/utils/helpers';
import { ProfileDropdown } from '@/components/profile/ProfileDropdown';
import { NotificationDropdown } from '@/components/NotificationDropdown';
import ThemeCustomizer from '@/components/theme/ThemeCustomizer';

export default function Navbar() {
  const router = useRouter();
  const { user, logout, isAuthenticated } = useAuth();
  const { currentTheme, setTheme } = useTheme();
  const { resetTour } = useTour();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const notificationRef = useRef<HTMLDivElement>(null);

  // Socket connection status
  const {
    isConnected: isSocketConnected,
    isEnabled: isSocketEnabled,
    connectionError,
  } = useNotificationSocket();

  // Notification hook
  const {
    notifications,
    unreadCount,
    isLoading,
    hasMore,
    hasFetched,
    fetchNotifications,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    deleteAllRead,
    loadMore,
  } = useNotifications();

  // Handle tour restart - navigate to feed and reset tour
  const handleRestartTour = () => {
    resetTour();
    router.push('/feed');
  };

  // Handle notification dropdown open - fetch notifications if not already fetched
  const handleNotificationToggle = () => {
    const newState = !isNotificationOpen;
    setIsNotificationOpen(newState);

    // Fetch notifications when opening dropdown for the first time
    if (newState && !hasFetched) {
      fetchNotifications();
    }
  };

  // Close dropdown when clicking outside
  useOnClickOutside(dropdownRef, () => setIsDropdownOpen(false));

  const handleLogout = async () => {
    try {
      await logout();
      setIsDropdownOpen(false);
      router.push('/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const handleNavigate = (path: string) => {
    router.push(path);
    setIsDropdownOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-base-100 border-b border-base-300 shadow-sm backdrop-blur-sm bg-opacity-95">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo/Brand */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => router.push(isAuthenticated ? '/feed' : '/')}
              className="text-2xl font-bold text-primary hover:text-primary/80 transition-colors flex items-center gap-2"
              aria-label="StackCircle Home"
            >
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              <span className="hidden sm:inline">StackCircle</span>
            </button>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-2">
            {/* Users List Button - Only show when authenticated */}
            {isAuthenticated && (
              <Button
                onClick={() => router.push('/users')}
                variant="ghost"
                size="icon"
                aria-label="Browse all users"
                title="All Users"
                data-tour="users-button"
              >
                <Users className="h-5 w-5" />
              </Button>
            )}

            {/* Notifications Button - Only show when authenticated */}
            {isAuthenticated && (
              <div className="relative" ref={notificationRef}>
                <Button
                  onClick={handleNotificationToggle}
                  variant="ghost"
                  size="icon"
                  aria-label="Notifications"
                  title={
                    !isSocketEnabled
                      ? 'Notifications (WebSocket disabled)'
                      : isSocketConnected
                        ? 'Notifications (Live)'
                        : connectionError
                          ? `Notifications (Offline: ${connectionError})`
                          : 'Notifications (Connecting...)'
                  }
                  data-tour="notifications-button"
                  className="relative"
                >
                  <Bell className="h-5 w-5" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-error text-[10px] font-bold text-white">
                      {unreadCount > 99 ? '99+' : unreadCount}
                    </span>
                  )}
                  {/* Socket connection indicator - only show if enabled */}
                  {isSocketEnabled && isSocketConnected && (
                    <span
                      className="absolute bottom-0 right-0 w-2 h-2 bg-success rounded-full border border-base-100"
                      title="Live notifications enabled"
                    />
                  )}
                </Button>

                <NotificationDropdown
                  isOpen={isNotificationOpen}
                  notifications={notifications}
                  unreadCount={unreadCount}
                  isLoading={isLoading}
                  hasMore={hasMore}
                  onClose={() => setIsNotificationOpen(false)}
                  onMarkAsRead={markAsRead}
                  onMarkAllAsRead={markAllAsRead}
                  onDelete={deleteNotification}
                  onDeleteAllRead={deleteAllRead}
                  onLoadMore={loadMore}
                />
              </div>
            )}

            {/* Theme Toggle */}
            <Button
              onClick={() => setTheme(currentTheme === 'dark' ? 'light' : 'dark')}
              variant="ghost"
              size="icon"
              aria-label="Toggle theme"
              title={`Switch to ${currentTheme === 'dark' ? 'light' : 'dark'} mode`}
              data-tour="theme-toggle"
            >
              {currentTheme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>

            {/* Theme Customizer */}
            {isAuthenticated && (
              <Button
                onClick={() => setIsCustomizerOpen(true)}
                variant="ghost"
                size="icon"
                aria-label="Customize theme colors"
                title="Customize theme colors"
              >
                <Palette className="h-5 w-5" />
              </Button>
            )}

            {/* Profile Dropdown */}
            {isAuthenticated && user ? (
              <div className="relative" ref={dropdownRef} data-tour="profile-dropdown">
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors border border-img"
                  aria-haspopup="menu"
                  aria-expanded={isDropdownOpen}
                  aria-label="User profile menu"
                >
                  {getImageUrl(user.profileImage) ? (
                    <img
                      src={getImageUrl(user.profileImage)!}
                      alt={user.username}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-purple-500/20 text-purple-600 dark:text-purple-400 flex items-center justify-center text-sm font-medium">
                      {getInitials(user.firstName, user.lastName, user.username)}
                    </div>
                  )}
                </button>

                <ProfileDropdown
                  isOpen={isDropdownOpen}
                  user={user}
                  onClose={() => setIsDropdownOpen(false)}
                  onNavigate={handleNavigate}
                  onLogout={handleLogout}
                  onRestartTour={handleRestartTour}
                />
              </div>
            ) : (
              <Button onClick={() => router.push('/login')} variant="primary" size="sm">
                Login
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Theme Customizer Modal */}
      <ThemeCustomizer isOpen={isCustomizerOpen} onClose={() => setIsCustomizerOpen(false)} />
    </nav>
  );
}
