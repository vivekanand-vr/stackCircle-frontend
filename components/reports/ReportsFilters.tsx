/**
 * ReportsFilters Component
 * Filters for reports list
 */

'use client';

import { Filter } from 'lucide-react';
import type {
  ReportFilters as ReportFiltersType,
  ReportType,
  ReportStatus,
} from '@/lib/types/report.types';

interface ReportsFiltersProps {
  filters: ReportFiltersType;
  onFilterChange: (filters: ReportFiltersType) => void;
}

const REPORT_TYPES: { value: ReportType; label: string }[] = [
  { value: 'SPAM', label: 'Spam' },
  { value: 'OFFENSIVE', label: 'Offensive' },
  { value: 'HARASSMENT', label: 'Harassment' },
  { value: 'MISINFORMATION', label: 'Misinformation' },
  { value: 'COPYRIGHT', label: 'Copyright' },
  { value: 'OFF_TOPIC', label: 'Off-Topic' },
  { value: 'OTHER', label: 'Other' },
];

const REPORT_STATUSES: { value: ReportStatus; label: string }[] = [
  { value: 'PENDING', label: 'Pending' },
  { value: 'REVIEWING', label: 'Reviewing' },
  { value: 'RESOLVED', label: 'Resolved' },
  { value: 'DISMISSED', label: 'Dismissed' },
];

export default function ReportsFilters({ filters, onFilterChange }: ReportsFiltersProps) {
  const handleStatusChange = (status: ReportStatus | '') => {
    onFilterChange({ ...filters, status: status || undefined });
  };

  const handleTypeChange = (type: ReportType | '') => {
    onFilterChange({ ...filters, type: type || undefined });
  };

  const handleClearFilters = () => {
    onFilterChange({ page: 1, limit: filters.limit || 20 });
  };

  const hasFilters = filters.status || filters.type;

  return (
    <div className="card bg-base-200 border border-base-300 rounded-xl p-4 mb-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
        {/* Filter Icon & Title */}
        <div className="flex items-center gap-2 shrink-0">
          <Filter className="w-5 h-5 text-primary" />
          <span className="font-semibold text-base-content">Filters</span>
        </div>

        {/* Status Filter */}
        <div className="flex-1 min-w-0">
          <label htmlFor="status-filter" className="block text-xs text-base-content/60 mb-1">
            Status
          </label>
          <select
            id="status-filter"
            value={filters.status || ''}
            onChange={(e) => handleStatusChange(e.target.value as ReportStatus | '')}
            className="w-full px-3 py-2 bg-base-100 text-base-content rounded-lg border border-base-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
          >
            <option value="">All Statuses</option>
            {REPORT_STATUSES.map((status) => (
              <option key={status.value} value={status.value}>
                {status.label}
              </option>
            ))}
          </select>
        </div>

        {/* Type Filter */}
        <div className="flex-1 min-w-0">
          <label htmlFor="type-filter" className="block text-xs text-base-content/60 mb-1">
            Type
          </label>
          <select
            id="type-filter"
            value={filters.type || ''}
            onChange={(e) => handleTypeChange(e.target.value as ReportType | '')}
            className="w-full px-3 py-2 bg-base-100 text-base-content rounded-lg border border-base-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
          >
            <option value="">All Types</option>
            {REPORT_TYPES.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </div>

        {/* Clear Filters */}
        {hasFilters && (
          <button
            onClick={handleClearFilters}
            className="px-4 py-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
          >
            Clear Filters
          </button>
        )}
      </div>
    </div>
  );
}
