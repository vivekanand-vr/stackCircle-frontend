/**
 * Badge Management Page - System User Only
 *
 * Manage badges: create, edit, delete, and award badges to users
 * Protected route - requires system user (isSystem = true)
 */

'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/context/AuthContext';
import { useBadges, useBadgeForm } from '@/hooks';
import { Badge as BadgeType, BadgeTier } from '@/lib/types/badge.types';
import { Plus, Filter, X, Search, Award } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import PageHeader from '@/components/layout/PageHeader';
import BadgeCard from '@/components/badges/BadgeCard';
import BadgeFormModal from '@/components/badges/BadgeFormModal';
import AwardBadgeModal from '@/components/badges/AwardBadgeModal';
import { BadgeListSkeleton } from '@/components/shimmer/BadgeCardSkeleton';
import { ConfirmationModal } from '@/components/ConfirmationModal';
import Empty from '@/components/Empty';
import { Input } from '@/components/ui/Input';
import { toast } from '@/lib/utils/toast';

export default function BadgeManagementPage() {
  const router = useRouter();
  const { user, isLoading: isAuthLoading } = useAuth();

  const {
    badges,
    isLoading,
    total,
    page,
    totalPages,
    filters,
    setFilters,
    goToPage,
    refresh,
    deleteBadge,
    hardDeleteBadge,
  } = useBadges();

  const { isSubmitting, createBadge, updateBadge, awardBadge } = useBadgeForm();

  // Modal states
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isAwardModalOpen, setIsAwardModalOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedBadge, setSelectedBadge] = useState<BadgeType | null>(null);
  const [badgeToDelete, setBadgeToDelete] = useState<{ id: string; hard: boolean } | null>(null);

  // Filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [tierFilter, setTierFilter] = useState<BadgeTier | ''>('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'active' | 'inactive'>('all');

  // Redirect non-system users away from this page
  // TODO: Consider a 403 Forbidden page instead of redirecting to feed
  useEffect(() => {
    if (!isAuthLoading && (!user || !user.isSystem)) {
      toast.error('Access Denied', 'This page is only accessible to system users');
      router.push('/feed');
    }
  }, [user, isAuthLoading, router]);

  // Don't render anything until auth is loaded
  if (isAuthLoading || !user || !user.isSystem) {
    return null;
  }

  // Handle badge creation
  const handleCreate = () => {
    setSelectedBadge(null);
    setIsFormModalOpen(true);
  };

  // Handle badge edit
  const handleEdit = (badge: BadgeType) => {
    setSelectedBadge(badge);
    setIsFormModalOpen(true);
  };

  // Handle badge award
  const handleAward = (badge: BadgeType) => {
    setSelectedBadge(badge);
    setIsAwardModalOpen(true);
  };

  // Handle form submit
  const handleFormSubmit = async (data: any) => {
    if (selectedBadge) {
      await updateBadge(selectedBadge.id, data);
    } else {
      await createBadge(data);
    }
    refresh();
  };

  // Handle award submit
  const handleAwardSubmit = async (badgeId: string, userId: string) => {
    await awardBadge(badgeId, userId);
  };

  // Handle delete
  const handleDelete = (id: string) => {
    setBadgeToDelete({ id, hard: false });
  };

  const handleHardDelete = (id: string) => {
    setBadgeToDelete({ id, hard: true });
  };

  const confirmDelete = async () => {
    if (!badgeToDelete) return;

    try {
      if (badgeToDelete.hard) {
        await hardDeleteBadge(badgeToDelete.id);
      } else {
        await deleteBadge(badgeToDelete.id);
      }
      setBadgeToDelete(null);
    } catch (error) {
      // Error is handled in the hook
    }
  };

  // Apply filters
  const applyFilters = () => {
    setFilters({
      search: searchTerm.trim() || undefined,
      tier: tierFilter || undefined,
      isActive: activeFilter === 'all' ? undefined : activeFilter === 'active',
    });
    setIsFilterOpen(false);
  };

  // Clear filters
  const clearFilters = () => {
    setSearchTerm('');
    setTierFilter('');
    setActiveFilter('all');
    setFilters({});
    setIsFilterOpen(false);
  };

  const hasActiveFilters =
    filters.search || filters.tier !== undefined || filters.isActive !== undefined;

  return (
    <>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="mb-6">
          <PageHeader
            title="Badge Management"
            subtitle="Create, edit, and manage platform badges"
            backTitle="Back to feed"
          />
        </div>

        {/* Actions Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <Button variant="primary" onClick={handleCreate} className="flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Create Badge
            </Button>

            <button
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 ${
                hasActiveFilters
                  ? 'bg-primary text-primary-content'
                  : 'bg-base-200 hover:bg-base-300 text-base-content'
              }`}
            >
              <Filter className="w-4 h-4" />
              Filter
              {hasActiveFilters && <span className="w-2 h-2 bg-primary-content rounded-full" />}
            </button>
          </div>

          <div className="text-sm text-base-content/60">
            {total} {total === 1 ? 'badge' : 'badges'} total
          </div>
        </div>

        {/* Filter Panel */}
        {isFilterOpen && (
          <div className="bg-base-200 rounded-lg p-4 mb-6 border border-base-300">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Search */}
              <div>
                <label className="block text-sm font-medium text-base-content mb-2">Search</label>
                <Input
                  value={searchTerm}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setSearchTerm(e.target.value)
                  }
                  placeholder="Search badges..."
                />
              </div>

              {/* Tier Filter */}
              <div>
                <label className="block text-sm font-medium text-base-content mb-2">Tier</label>
                <select
                  value={tierFilter}
                  onChange={(e) => setTierFilter(e.target.value as BadgeTier | '')}
                  className="w-full px-4 py-2 bg-base-100 border border-base-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-base-content"
                >
                  <option value="">All Tiers</option>
                  <option value={BadgeTier.BRONZE}>Bronze</option>
                  <option value={BadgeTier.SILVER}>Silver</option>
                  <option value={BadgeTier.GOLD}>Gold</option>
                  <option value={BadgeTier.PLATINUM}>Platinum</option>
                </select>
              </div>

              {/* Active Filter */}
              <div>
                <label className="block text-sm font-medium text-base-content mb-2">Status</label>
                <select
                  value={activeFilter}
                  onChange={(e) => setActiveFilter(e.target.value as 'all' | 'active' | 'inactive')}
                  className="w-full px-4 py-2 bg-base-100 border border-base-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-base-content"
                >
                  <option value="all">All</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
            </div>

            {/* Filter Actions */}
            <div className="flex items-center justify-end gap-3 mt-4">
              <button
                onClick={clearFilters}
                className="px-4 py-2 text-sm font-medium text-base-content/60 hover:text-base-content transition-colors"
              >
                Clear
              </button>
              <Button variant="primary" onClick={applyFilters}>
                Apply Filters
              </Button>
            </div>
          </div>
        )}

        {/* Badges Grid */}
        {isLoading ? (
          <BadgeListSkeleton count={6} />
        ) : badges.length === 0 ? (
          <Empty
            icon={Award}
            title={hasActiveFilters ? 'No badges found' : 'No badges yet'}
            subtitle={
              hasActiveFilters
                ? 'Try adjusting your filters'
                : 'Create your first badge to get started'
            }
          />
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              {badges.map((badge) => (
                <BadgeCard
                  key={badge.id}
                  badge={badge}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  onHardDelete={handleHardDelete}
                  onAward={handleAward}
                />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2">
                <Button variant="ghost" onClick={() => goToPage(page - 1)} disabled={page === 1}>
                  Previous
                </Button>

                <div className="flex items-center gap-2">
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    let pageNum: number;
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
                      <button
                        key={pageNum}
                        onClick={() => goToPage(pageNum)}
                        className={`w-10 h-10 rounded-lg font-medium transition-colors ${
                          page === pageNum
                            ? 'bg-primary text-primary-content'
                            : 'bg-base-200 hover:bg-base-300 text-base-content'
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                </div>

                <Button
                  variant="ghost"
                  onClick={() => goToPage(page + 1)}
                  disabled={page === totalPages}
                >
                  Next
                </Button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Modals */}
      <BadgeFormModal
        isOpen={isFormModalOpen}
        onClose={() => {
          setIsFormModalOpen(false);
          setSelectedBadge(null);
        }}
        onSubmit={handleFormSubmit}
        badge={selectedBadge}
        isSubmitting={isSubmitting}
      />

      <AwardBadgeModal
        isOpen={isAwardModalOpen}
        onClose={() => {
          setIsAwardModalOpen(false);
          setSelectedBadge(null);
        }}
        badge={selectedBadge}
        onAward={handleAwardSubmit}
        isAwarding={isSubmitting}
      />

      <ConfirmationModal
        isOpen={!!badgeToDelete}
        onClose={() => setBadgeToDelete(null)}
        onConfirm={confirmDelete}
        title={badgeToDelete?.hard ? 'Permanently Delete Badge?' : 'Deactivate Badge?'}
        description={
          badgeToDelete?.hard
            ? 'This will permanently remove the badge from all users. This action cannot be undone.'
            : 'Users who already earned this badge will keep it, but it will not be awarded to new users.'
        }
        confirmText={badgeToDelete?.hard ? 'Delete Permanently' : 'Deactivate'}
        variant={badgeToDelete?.hard ? 'danger' : 'warning'}
      />
    </>
  );
}
