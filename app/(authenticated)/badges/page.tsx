/**
 * Badge Management Page - System User Only
 *
 * Manage badges: create, edit, delete, and award badges to users
 * Protected route - requires system user (isSystem = true)
 */

'use client';

import { useEffect, useState, useRef } from 'react';
import { useBadges, useBadgeForm } from '@/hooks';
import { Badge as BadgeType, BadgeTier } from '@/lib/types/badge.types';
import { Plus, Filter, X, Search, Award, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import PageHeader from '@/components/layout/PageHeader';
import BadgeCard from '@/components/badges/BadgeCard';
import BadgeFormModal from '@/components/badges/BadgeFormModal';
import AwardBadgeModal from '@/components/badges/AwardBadgeModal';
import { BadgeListSkeleton } from '@/components/shimmer/BadgeCardSkeleton';
import { ConfirmationModal } from '@/components/ConfirmationModal';
import Empty from '@/components/Empty';
import { Input } from '@/components/ui/Input';
import SystemGuard from '@/components/guards/SystemGuard';

export default function BadgeManagementPage() {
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

  // Dropdown states
  const [isTierDropdownOpen, setIsTierDropdownOpen] = useState(false);
  const [isStatusDropdownOpen, setIsStatusDropdownOpen] = useState(false);
  const tierDropdownRef = useRef<HTMLDivElement>(null);
  const statusDropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (tierDropdownRef.current && !tierDropdownRef.current.contains(event.target as Node)) {
        setIsTierDropdownOpen(false);
      }
      if (statusDropdownRef.current && !statusDropdownRef.current.contains(event.target as Node)) {
        setIsStatusDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close dropdowns on Escape key
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsTierDropdownOpen(false);
        setIsStatusDropdownOpen(false);
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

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
    <SystemGuard>
      <>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="mb-6">
            <PageHeader
              title="Badge Management"
              subtitle="Create, edit, and manage platform badges"
              backTitle="Back to profile"
              backRoute="/profile"
            />
          </div>

          {/* Actions Bar */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <Button variant="primary" onClick={handleCreate} className="flex items-center gap-2">
                <Plus className="w-4 h-4" />
                Create Badge
              </Button>

              <Button onClick={() => setIsFilterOpen(!isFilterOpen)}>
                <Filter className="w-4 h-4" />
                Filter
                {hasActiveFilters && <span className="w-2 h-2 bg-error rounded-full" />}
              </Button>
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
                  <div ref={tierDropdownRef} className="relative">
                    <button
                      type="button"
                      onClick={() => setIsTierDropdownOpen(!isTierDropdownOpen)}
                      className="w-full px-4 py-3 bg-base-200 border border-base-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-base-content flex items-center justify-between"
                    >
                      <span>
                        {tierFilter === ''
                          ? 'All Tiers'
                          : tierFilter === BadgeTier.BRONZE
                            ? 'Bronze'
                            : tierFilter === BadgeTier.SILVER
                              ? 'Silver'
                              : tierFilter === BadgeTier.GOLD
                                ? 'Gold'
                                : 'Platinum'}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-base-content/50 transition-transform duration-200 ${
                          isTierDropdownOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {isTierDropdownOpen && (
                      <div className="absolute z-50 w-full mt-1 bg-base-100 border border-base-300 rounded-lg shadow-lg overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                        <div className="max-h-60 overflow-y-auto">
                          {[
                            { value: '', label: 'All Tiers' },
                            { value: BadgeTier.BRONZE, label: 'Bronze' },
                            { value: BadgeTier.SILVER, label: 'Silver' },
                            { value: BadgeTier.GOLD, label: 'Gold' },
                            { value: BadgeTier.PLATINUM, label: 'Platinum' },
                          ].map((option) => (
                            <button
                              key={option.value}
                              type="button"
                              onClick={() => {
                                setTierFilter(option.value as BadgeTier | '');
                                setIsTierDropdownOpen(false);
                              }}
                              className={`w-full px-4 py-2.5 text-left text-sm transition-colors ${
                                option.value === tierFilter
                                  ? 'bg-primary/10 text-primary font-medium'
                                  : 'text-base-content hover:bg-base-200'
                              }`}
                            >
                              {option.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Active Filter */}
                <div>
                  <label className="block text-sm font-medium text-base-content mb-2">Status</label>
                  <div ref={statusDropdownRef} className="relative">
                    <button
                      type="button"
                      onClick={() => setIsStatusDropdownOpen(!isStatusDropdownOpen)}
                      className="w-full px-4 py-3 bg-base-200 border border-base-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-base-content flex items-center justify-between"
                    >
                      <span>
                        {activeFilter === 'all'
                          ? 'All'
                          : activeFilter === 'active'
                            ? 'Active'
                            : 'Inactive'}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-base-content/50 transition-transform duration-200 ${
                          isStatusDropdownOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {isStatusDropdownOpen && (
                      <div className="absolute z-50 w-full mt-1 bg-base-100 border border-base-300 rounded-lg shadow-lg overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                        <div className="max-h-60 overflow-y-auto">
                          {[
                            { value: 'all', label: 'All' },
                            { value: 'active', label: 'Active' },
                            { value: 'inactive', label: 'Inactive' },
                          ].map((option) => (
                            <button
                              key={option.value}
                              type="button"
                              onClick={() => {
                                setActiveFilter(option.value as 'all' | 'active' | 'inactive');
                                setIsStatusDropdownOpen(false);
                              }}
                              className={`w-full px-4 py-2.5 text-left text-sm transition-colors ${
                                option.value === activeFilter
                                  ? 'bg-primary/10 text-primary font-medium'
                                  : 'text-base-content hover:bg-base-200'
                              }`}
                            >
                              {option.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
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
    </SystemGuard>
  );
}
