/**
 * ReportsFilters Component
 * Filters for reports list
 */

'use client';

import { useState, useRef, useEffect } from 'react';
import { Filter, ChevronDown } from 'lucide-react';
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
  const [isStatusDropdownOpen, setIsStatusDropdownOpen] = useState(false);
  const [isTypeDropdownOpen, setIsTypeDropdownOpen] = useState(false);
  const statusDropdownRef = useRef<HTMLDivElement>(null);
  const typeDropdownRef = useRef<HTMLDivElement>(null);

  const handleStatusChange = (status: ReportStatus | '') => {
    onFilterChange({ ...filters, status: status || undefined });
    setIsStatusDropdownOpen(false);
  };

  const handleTypeChange = (type: ReportType | '') => {
    onFilterChange({ ...filters, type: type || undefined });
    setIsTypeDropdownOpen(false);
  };

  const handleClearFilters = () => {
    onFilterChange({ page: 1, limit: filters.limit || 20 });
  };

  const hasFilters = filters.status || filters.type;

  // Click outside handlers
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (statusDropdownRef.current && !statusDropdownRef.current.contains(event.target as Node)) {
        setIsStatusDropdownOpen(false);
      }
      if (typeDropdownRef.current && !typeDropdownRef.current.contains(event.target as Node)) {
        setIsTypeDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="flex flex-row gap-2 justify-end mb-6">
      {/* Status Filter */}
      <div ref={statusDropdownRef} className="min-w-40 relative">
        <button
          type="button"
          onClick={() => setIsStatusDropdownOpen(!isStatusDropdownOpen)}
          className="w-full px-4 py-3 bg-base-200 border border-base-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-base-content flex items-center justify-between"
        >
          <span>
            {filters.status
              ? REPORT_STATUSES.find((s) => s.value === filters.status)?.label
              : 'All Statuses'}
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
              <button
                type="button"
                onClick={() => handleStatusChange('')}
                className={`w-full px-4 py-2.5 text-left text-sm transition-colors ${
                  !filters.status
                    ? 'bg-primary/10 text-primary font-medium'
                    : 'text-base-content hover:bg-base-200'
                }`}
              >
                All Statuses
              </button>
              {REPORT_STATUSES.map((status) => (
                <button
                  key={status.value}
                  type="button"
                  onClick={() => handleStatusChange(status.value)}
                  className={`w-full px-4 py-2.5 text-left text-sm transition-colors ${
                    status.value === filters.status
                      ? 'bg-primary/10 text-primary font-medium'
                      : 'text-base-content hover:bg-base-200'
                  }`}
                >
                  {status.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Type Filter */}
      <div ref={typeDropdownRef} className="min-w-40 relative">
        <button
          type="button"
          onClick={() => setIsTypeDropdownOpen(!isTypeDropdownOpen)}
          className="w-full px-4 py-3 bg-base-200 border border-base-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-base-content flex items-center justify-between"
        >
          <span>
            {filters.type ? REPORT_TYPES.find((t) => t.value === filters.type)?.label : 'All Types'}
          </span>
          <ChevronDown
            className={`w-4 h-4 text-base-content/50 transition-transform duration-200 ${
              isTypeDropdownOpen ? 'rotate-180' : ''
            }`}
          />
        </button>

        {isTypeDropdownOpen && (
          <div className="absolute z-50 w-full mt-1 bg-base-100 border border-base-300 rounded-lg shadow-lg overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="max-h-60 overflow-y-auto">
              <button
                type="button"
                onClick={() => handleTypeChange('')}
                className={`w-full px-4 py-2.5 text-left text-sm transition-colors ${
                  !filters.type
                    ? 'bg-primary/10 text-primary font-medium'
                    : 'text-base-content hover:bg-base-200'
                }`}
              >
                All Types
              </button>
              {REPORT_TYPES.map((type) => (
                <button
                  key={type.value}
                  type="button"
                  onClick={() => handleTypeChange(type.value)}
                  className={`w-full px-4 py-2.5 text-left text-sm transition-colors ${
                    type.value === filters.type
                      ? 'bg-primary/10 text-primary font-medium'
                      : 'text-base-content hover:bg-base-200'
                  }`}
                >
                  {type.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
