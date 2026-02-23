/**
 * SortFilter Component
 * Filter buttons for sorting posts by different criteria
 */

'use client';

import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { TrendingUp, Clock, Flame, Sparkles, Search } from 'lucide-react';
import type { PostSortBy } from '@/lib/types/common.types';

interface SortOption {
  value: PostSortBy;
  label: string;
  icon: React.ReactNode;
}

interface SortFilterProps {
  currentSort: PostSortBy;
  searchTerm: string;
  onSortChange: (sort: PostSortBy) => void;
  onSearchChange: (search: string) => void;
}

const sortOptions: SortOption[] = [
  {
    value: 'for-you',
    label: 'For You',
    icon: <Sparkles className="w-4 h-4" />,
  },
  {
    value: 'popularity',
    label: 'Popular',
    icon: <TrendingUp className="w-4 h-4" />,
  },
  {
    value: 'newest',
    label: 'Recent',
    icon: <Clock className="w-4 h-4" />,
  },
  {
    value: 'trending',
    label: 'Trending',
    icon: <Flame className="w-4 h-4" />,
  },
];

export default function SortFilter({
  currentSort,
  searchTerm,
  onSortChange,
  onSearchChange,
}: SortFilterProps) {
  return (
    <div className="border border-base-300 rounded-lg p-4">
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
        {/* Search Bar - Takes available space on desktop, full width on mobile */}
        <div className="w-full sm:flex-1">
          <Input
            type="text"
            placeholder="Search posts..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            leftIcon={<Search className="w-5 h-5" />}
            fullWidth
          />
        </div>

        {/* Sort Buttons */}
        <div className="flex flex-wrap gap-2">
          {sortOptions.map((option) => (
            <Button
              key={option.value}
              onClick={() => onSortChange(option.value)}
              variant={currentSort === option.value ? 'primary' : 'ghost'}
              size="sm"
              className="gap-2"
            >
              {option.icon}
              {option.label}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
