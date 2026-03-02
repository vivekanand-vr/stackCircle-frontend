/**
 * Profile dropdown menu component used in the navbar
 */

import { User } from '@/lib/types/user.types';
import { getImageUrl, getInitials } from '@/lib/utils/helpers';
import { Button } from '@/components/ui/Button';
import {
  LogOut,
  Settings,
  User as UserIcon,
  FileText,
  HelpCircle,
  Files,
  Award,
} from 'lucide-react';

interface ProfileDropdownProps {
  isOpen: boolean;
  user: User;
  onClose: () => void;
  onNavigate: (path: string) => void;
  onLogout: () => void | Promise<void>;
  onRestartTour?: () => void;
}

export function ProfileDropdown({
  isOpen,
  user,
  onClose,
  onNavigate,
  onLogout,
  onRestartTour,
}: ProfileDropdownProps) {
  if (!isOpen) return null;

  return (
    <div
      className="absolute right-0 mt-2 w-64 bg-base-200 border border-base-300 rounded-lg shadow-xl overflow-hidden"
      role="menu"
      aria-label="Profile menu"
    >
      <div className="p-4 border-b border-base-300">
        <div className="flex items-center gap-3">
          {getImageUrl(user.profileImage) ? (
            <img
              src={getImageUrl(user.profileImage)!}
              alt={user.username}
              className="w-10 h-10 rounded-full object-cover border border-img"
            />
          ) : (
            <div className="w-10 h-10 rounded-full bg-primary/20 text-primary flex items-center justify-center text-sm font-medium border border-img">
              {getInitials(user.firstName, user.lastName, user.username)}
            </div>
          )}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-base-content truncate">
              {user.firstName && user.lastName
                ? `${user.firstName} ${user.lastName}`
                : user.username}
            </p>
            <p className="text-xs text-base-content/60 truncate">@{user.username}</p>
          </div>
        </div>
      </div>

      <div className="py-1">
        <Button
          variant="ghost"
          size="md"
          className="w-full justify-start px-4 py-2.5 text-sm text-base-content hover:bg-base-300"
          iconLeft={<UserIcon className="h-5 w-5 text-base-content/70" />}
          onClick={() => {
            onNavigate('/profile');
            onClose();
          }}
        >
          View Profile
        </Button>
        <Button
          variant="ghost"
          size="md"
          className="w-full justify-start px-4 py-2.5 text-sm text-base-content hover:bg-base-300"
          iconLeft={<FileText className="h-5 w-5 text-base-content/70" />}
          onClick={() => {
            onNavigate('/my-posts');
            onClose();
          }}
        >
          My Posts
        </Button>
        {/* TODO: Create a SystemGuard component which will check the boolean and render the children or else null */}
        {user.isSystem && (
          <>
            <Button
              variant="ghost"
              size="md"
              className="w-full justify-start px-4 py-2.5 text-sm text-base-content hover:bg-accent/10"
              iconLeft={<Files className="h-5 w-5 text-base-content/70" />}
              onClick={() => {
                onNavigate('/posts');
                onClose();
              }}
            >
              All Posts
            </Button>
            <Button
              variant="ghost"
              size="md"
              className="w-full justify-start px-4 py-2.5 text-sm text-base-content hover:bg-accent/10"
              iconLeft={<Award className="h-5 w-5 text-base-content/70" />}
              onClick={() => {
                onNavigate('/badges');
                onClose();
              }}
            >
              Manage Badges
            </Button>
          </>
        )}
        <Button
          variant="ghost"
          size="md"
          className="w-full justify-start px-4 py-2.5 text-sm text-base-content hover:bg-base-300"
          iconLeft={<Settings className="h-5 w-5 text-base-content/70" />}
          onClick={() => {
            onNavigate('/settings');
            onClose();
          }}
        >
          Settings
        </Button>
        {onRestartTour && (
          <Button
            variant="ghost"
            size="md"
            className="w-full justify-start px-4 py-2.5 text-sm text-primary hover:bg-primary/10"
            iconLeft={<HelpCircle className="h-5 w-5" />}
            onClick={() => {
              onRestartTour();
              onClose();
            }}
          >
            Guide Tour
          </Button>
        )}
        <Button
          variant="ghost"
          size="md"
          className="w-full justify-start px-4 py-2.5 text-sm text-error hover:bg-error/10"
          iconLeft={<LogOut className="h-5 w-5" />}
          onClick={() => {
            onClose();
            onLogout();
          }}
        >
          Logout
        </Button>
      </div>
    </div>
  );
}
