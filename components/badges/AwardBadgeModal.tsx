/**
 * AwardBadgeModal Component
 *
 * Modal for awarding a badge to a user
 */

'use client';

import { useState } from 'react';
import { X, Award, Loader2, Search } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge as BadgeType } from '@/lib/types/badge.types';
import { getImageUrl } from '@/lib/utils/helpers';
import { UserService } from '@/lib/api/services/user.service';
import { useDebounce } from '@/hooks/common/useDebounce';
import { useEffect } from 'react';
import type { User } from '@/lib/types/user.types';

interface AwardBadgeModalProps {
  isOpen: boolean;
  onClose: () => void;
  badge: BadgeType | null;
  onAward: (badgeId: string, userId: string) => Promise<void>;
  isAwarding: boolean;
}

export default function AwardBadgeModal({
  isOpen,
  onClose,
  badge,
  onAward,
  isAwarding,
}: AwardBadgeModalProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [users, setUsers] = useState<User[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const debouncedSearch = useDebounce(searchTerm, 500);

  useEffect(() => {
    if (!debouncedSearch.trim()) {
      setUsers([]);
      return;
    }

    const searchUsers = async () => {
      try {
        setIsSearching(true);
        const response = await UserService.getAllUsers({ search: debouncedSearch, limit: 10 });
        setUsers(response.users);
      } catch (error) {
        console.error('Failed to search users:', error);
        setUsers([]);
      } finally {
        setIsSearching(false);
      }
    };

    searchUsers();
  }, [debouncedSearch]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!badge || !selectedUser) return;

    try {
      await onAward(badge.id, selectedUser.id);
      setSearchTerm('');
      setSelectedUser(null);
      setUsers([]);
      onClose();
    } catch (error) {
      // Error handling is done in the hook
    }
  };

  const handleClose = () => {
    setSearchTerm('');
    setSelectedUser(null);
    setUsers([]);
    onClose();
  };

  if (!isOpen || !badge) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <div className="bg-base-100 rounded-lg shadow-xl max-w-md w-full">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-base-300">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-primary/10 border-2 border-primary/30 flex items-center justify-center">
              {badge.icon && getImageUrl(badge.icon) ? (
                <img
                  src={getImageUrl(badge.icon)!}
                  alt={badge.name}
                  className="w-8 h-8 object-contain"
                />
              ) : (
                <Award className="w-6 h-6 text-primary" />
              )}
            </div>
            <div>
              <h2 className="text-xl font-bold text-base-content">Award Badge</h2>
              <p className="text-sm text-base-content/60">{badge.name}</p>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-base-200 rounded-lg transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5 text-base-content/60" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Search Users */}
          <div>
            <label className="block text-sm font-medium text-base-content mb-2">Search User</label>
            <div className="relative">
              <Input
                value={searchTerm}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}
                placeholder="Search by username or email..."
                autoComplete="off"
              />
              {isSearching && (
                <div className="absolute right-3 top-1/2 -translate-y-1/2">
                  <Loader2 className="w-4 h-4 animate-spin text-primary" />
                </div>
              )}
            </div>

            {/* Search Results */}
            {users.length > 0 && !selectedUser && (
              <div className="mt-2 bg-base-200 rounded-lg border border-base-300 max-h-60 overflow-y-auto">
                {users.map((user) => (
                  <button
                    key={user.id}
                    type="button"
                    onClick={() => {
                      setSelectedUser(user);
                      setSearchTerm('');
                      setUsers([]);
                    }}
                    className="w-full flex items-center gap-3 p-3 hover:bg-base-300 transition-colors text-left"
                  >
                    <div className="w-10 h-10 rounded-full bg-primary/10 border-2 border-primary/30 flex items-center justify-center overflow-hidden">
                      {user.profileImage && getImageUrl(user.profileImage) ? (
                        <img
                          src={getImageUrl(user.profileImage)!}
                          alt={user.username}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-sm font-medium text-primary">
                          {user.firstName?.charAt(0)}
                          {user.lastName?.charAt(0)}
                        </span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-base-content truncate">
                        {user.firstName} {user.lastName}
                      </p>
                      <p className="text-sm text-base-content/60 truncate">@{user.username}</p>
                    </div>
                  </button>
                ))}
              </div>
            )}

            {debouncedSearch && !isSearching && users.length === 0 && (
              <p className="text-sm text-base-content/60 mt-2">No users found</p>
            )}
          </div>

          {/* Selected User */}
          {selectedUser && (
            <div className="bg-base-200 rounded-lg p-4 border border-base-300">
              <p className="text-sm font-medium text-base-content/60 mb-2">Selected User</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 border-2 border-primary/30 flex items-center justify-center overflow-hidden">
                  {selectedUser.profileImage && getImageUrl(selectedUser.profileImage) ? (
                    <img
                      src={getImageUrl(selectedUser.profileImage)!}
                      alt={selectedUser.username}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-sm font-medium text-primary">
                      {selectedUser.firstName?.charAt(0)}
                      {selectedUser.lastName?.charAt(0)}
                    </span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-base-content truncate">
                    {selectedUser.firstName} {selectedUser.lastName}
                  </p>
                  <p className="text-sm text-base-content/60 truncate">@{selectedUser.username}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedUser(null)}
                  className="p-1 hover:bg-base-300 rounded transition-colors"
                >
                  <X className="w-4 h-4 text-base-content/60" />
                </button>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-4">
            <Button variant="ghost" onClick={handleClose} disabled={isAwarding} type="button">
              Cancel
            </Button>
            <Button variant="primary" type="submit" disabled={!selectedUser || isAwarding}>
              {isAwarding ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Awarding...
                </>
              ) : (
                <>
                  <Award className="w-4 h-4" />
                  Award Badge
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
