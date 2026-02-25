/**
 * Users List Page
 *
 * Displays a list of users based on type (all, followers, following)
 * Supports pagination and search functionality
 */

'use client';

import React, { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import PageHeader from '@/components/layout/PageHeader';
import UserCard from '@/components/users/UserCard';
import { UserCardsListSkeleton } from '@/components/shimmer/UserCardSkeleton';
import Empty from '@/components/Empty';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Search, Users, ChevronLeft, ChevronRight } from 'lucide-react';
import { useUsersList, type UserListType } from '@/hooks/useUsersList';
import { useDebounce } from '@/hooks/useDebounce';

export default function UsersListPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // Get type and username from query params
  const type = (searchParams.get('type') as UserListType) || 'all';
  const username = searchParams.get('username') || undefined;

  const [searchInput, setSearchInput] = useState('');
  const debouncedSearch = useDebounce(searchInput, 500);

  // Use the hook with URL params
  const { users, total, page, totalPages, isLoading, error, search, setSearch, goToPage, refresh } =
    useUsersList({
      type,
      username,
    });

  // Update search in hook when debounced value changes
  useEffect(() => {
    setSearch(debouncedSearch);
  }, [debouncedSearch, setSearch]);

  // Determine page title and subtitle based on type
  const getPageDetails = () => {
    if (type === 'followers') {
      return {
        title: 'Followers',
        subtitle: 'People who follow this user',
        backTitle: 'Back to profile',
      };
    } else if (type === 'following') {
      return {
        title: 'Following',
        subtitle: 'People this user follows',
        backTitle: 'Back to profile',
      };
    } else {
      return {
        title: 'All Users',
        subtitle: 'Discover and connect with other users',
        backTitle: 'Back to feed',
      };
    }
  };

  const { title, subtitle, backTitle } = getPageDetails();

  return (
    <div className="min-h-screen bg-base-200 flex flex-col">
      <Navbar />
      <div className="flex-1 flex flex-col max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Page Header */}
        <div className="mb-6 sm:mb-8">
          <PageHeader title={title} subtitle={subtitle} backTitle={backTitle} />
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <Input
              type="text"
              placeholder="Search users by name or username..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="pl-10"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-base-content/50" />
          </div>
        </div>

        {/* Results Summary */}
        {!isLoading && (
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-base-content/60">
              {total > 0 && (
                <>
                  Showing {users.length} of {total} user{total !== 1 ? 's' : ''}
                  {searchInput && <span> matching &quot;{searchInput}&quot;</span>}
                </>
              )}
            </p>
            {total > 0 && totalPages > 1 && (
              <p className="text-sm text-base-content/60">
                Page {page} of {totalPages}
              </p>
            )}
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="alert alert-error mb-6">
            <span>{error}</span>
          </div>
        )}

        {/* Loading State */}
        {isLoading && <UserCardsListSkeleton count={5} />}

        {/* Empty State */}
        {!isLoading && !error && users.length === 0 && (
          <Empty
            icon={Users}
            title={searchInput ? 'No users found' : 'No users yet'}
            subtitle={
              searchInput
                ? 'Try adjusting your search terms'
                : type === 'followers'
                  ? 'This user has no followers yet'
                  : type === 'following'
                    ? 'This user is not following anyone yet'
                    : 'Be the first to join!'
            }
          />
        )}

        {/* Users List */}
        {!isLoading && !error && users.length > 0 && (
          <>
            <div className="flex flex-col gap-4 mb-8">
              {users.map((user) => (
                <UserCard key={user.id} user={user} />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2">
                <Button
                  variant="outline"
                  onClick={() => goToPage(page - 1)}
                  disabled={page === 1}
                  iconLeft={<ChevronLeft className="w-4 h-4" />}
                >
                  Previous
                </Button>

                {/* Page Numbers */}
                <div className="flex items-center gap-1">
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    let pageNum;
                    if (totalPages <= 5) {
                      pageNum = i + 1;
                    } else if (page <= 3) {
                      pageNum = i + 1;
                    } else if (page >= totalPages - 2) {
                      pageNum = totalPages - 4 + i;
                    } else {
                      pageNum = page - 2 + i;
                    }

                    return (
                      <Button
                        key={pageNum}
                        variant={page === pageNum ? 'primary' : 'outline'}
                        onClick={() => goToPage(pageNum)}
                        className="min-w-10"
                      >
                        {pageNum}
                      </Button>
                    );
                  })}
                </div>

                <Button
                  variant="outline"
                  onClick={() => goToPage(page + 1)}
                  disabled={page === totalPages}
                  iconRight={<ChevronRight className="w-4 h-4" />}
                >
                  Next
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
