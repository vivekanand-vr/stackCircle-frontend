/**
 * Reports Management Page
 * System users can view and manage all content reports
 */

'use client';

import React, { useState } from 'react';
import SystemGuard from '@/components/guards/SystemGuard';
import PageHeader from '@/components/layout/PageHeader';
import { useReports } from '@/hooks';
import { AlertTriangle, TrendingUp, Clock, CheckCircle, XCircle } from 'lucide-react';
import ReportsTable from '@/components/reports/ReportsTable';
import ReportsFilters from '@/components/reports/ReportsFilters';
import ReportsStatistics from '@/components/reports/ReportsStatistics';
import type { ReportFilters, ReportStatus } from '@/lib/types/report.types';

export default function ReportsPage() {
  const [filters, setFilters] = useState<ReportFilters>({ page: 1, limit: 20 });

  const {
    reports,
    statistics,
    total,
    page,
    totalPages,
    isLoading,
    isLoadingStats,
    isUpdating,
    isDeleting,
    error,
    fetchReports,
    updateReportStatus,
    deleteReport,
    refresh,
  } = useReports(filters);

  const handleFilterChange = (newFilters: ReportFilters) => {
    setFilters({ ...newFilters, page: 1 });
    fetchReports({ ...newFilters, page: 1 });
  };

  const handlePageChange = (newPage: number) => {
    setFilters({ ...filters, page: newPage });
    fetchReports({ ...filters, page: newPage });
  };

  return (
    <SystemGuard>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Page Header */}
        <div className="mb-6 sm:mb-8">
          <PageHeader
            title="Content Reports"
            subtitle="Manage and review reported content"
            backTitle="Back to Profile"
          />
        </div>

        {/* Statistics Cards */}
        <ReportsStatistics statistics={statistics} isLoading={isLoadingStats} />

        {/* Filters */}
        <ReportsFilters filters={filters} onFilterChange={handleFilterChange} />

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-error/10 border border-error/30 rounded-lg text-error">
            {error}
          </div>
        )}

        {/* Reports Table */}
        <ReportsTable
          reports={reports}
          isLoading={isLoading}
          isUpdating={isUpdating}
          isDeleting={isDeleting}
          currentPage={page}
          totalPages={totalPages}
          totalCount={total}
          onPageChange={handlePageChange}
          onStatusUpdate={(reportId: string, status: ReportStatus) =>
            updateReportStatus(reportId, { status })
          }
          onDelete={deleteReport}
        />
      </div>
    </SystemGuard>
  );
}
