/**
 * useReports Hook
 * Manages reports list and actions for system users
 */

import { useState, useEffect } from 'react';
import { ReportService } from '@/lib/api/services/report.service';
import { toast } from '@/lib/utils/toast';
import type {
  Report,
  ReportStatistics,
  ReportFilters,
  UpdateReportStatusData,
} from '@/lib/types/report.types';

interface UseReportsReturn {
  // Data
  reports: Report[];
  statistics: ReportStatistics | null;
  total: number;
  page: number;
  totalPages: number;

  // Loading states
  isLoading: boolean;
  isLoadingStats: boolean;
  isUpdating: boolean;
  isDeleting: boolean;

  // Errors
  error: string | null;
  statsError: string | null;

  // Actions
  fetchReports: (filters?: ReportFilters) => Promise<void>;
  fetchStatistics: () => Promise<void>;
  updateReportStatus: (reportId: string, data: UpdateReportStatusData) => Promise<void>;
  deleteReport: (reportId: string) => Promise<void>;
  refresh: () => void;
}

export function useReports(initialFilters?: ReportFilters): UseReportsReturn {
  const [reports, setReports] = useState<Report[]>([]);
  const [statistics, setStatistics] = useState<ReportStatistics | null>(null);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(initialFilters?.page || 1);
  const [totalPages, setTotalPages] = useState(0);
  const [filters, setFilters] = useState<ReportFilters>(initialFilters || {});

  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingStats, setIsLoadingStats] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const [error, setError] = useState<string | null>(null);
  const [statsError, setStatsError] = useState<string | null>(null);

  // Fetch reports
  const fetchReports = async (newFilters?: ReportFilters) => {
    try {
      setIsLoading(true);
      setError(null);

      const filterToUse = newFilters || filters;
      setFilters(filterToUse);

      const data = await ReportService.getReports(filterToUse);
      setReports(data.reports);
      setTotal(data.total);
      setPage(data.page);
      setTotalPages(data.totalPages);
    } catch (err) {
      console.error('Failed to fetch reports:', err);
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch reports';
      setError(errorMessage);
      setReports([]);
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch statistics
  const fetchStatistics = async () => {
    try {
      setIsLoadingStats(true);
      setStatsError(null);

      const stats = await ReportService.getStatistics();
      setStatistics(stats);
    } catch (err) {
      console.error('Failed to fetch statistics:', err);
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch statistics';
      setStatsError(errorMessage);
    } finally {
      setIsLoadingStats(false);
    }
  };

  // Update report status
  const updateReportStatus = async (reportId: string, data: UpdateReportStatusData) => {
    try {
      setIsUpdating(true);

      const updatedReport = await ReportService.updateReportStatus(reportId, data);

      // Update local state
      setReports((prev) => prev.map((report) => (report.id === reportId ? updatedReport : report)));

      toast.success('Status updated', 'Report status has been updated successfully');

      // Refresh statistics
      fetchStatistics();
    } catch (err) {
      console.error('Failed to update report status:', err);
      const errorMessage = err instanceof Error ? err.message : 'Failed to update report status';
      toast.error('Update failed', errorMessage);
      throw err;
    } finally {
      setIsUpdating(false);
    }
  };

  // Delete report
  const deleteReport = async (reportId: string) => {
    try {
      setIsDeleting(true);

      await ReportService.deleteReport(reportId);

      // Remove from local state
      setReports((prev) => prev.filter((report) => report.id !== reportId));
      setTotal((prev) => prev - 1);

      toast.success('Report deleted', 'Report has been deleted successfully');

      // Refresh statistics
      fetchStatistics();
    } catch (err) {
      console.error('Failed to delete report:', err);
      const errorMessage = err instanceof Error ? err.message : 'Failed to delete report';
      toast.error('Delete failed', errorMessage);
      throw err;
    } finally {
      setIsDeleting(false);
    }
  };

  // Refresh data
  const refresh = () => {
    fetchReports(filters);
    fetchStatistics();
  };

  // Initial fetch
  useEffect(() => {
    fetchReports();
    fetchStatistics();
  }, []);

  return {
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
    statsError,
    fetchReports,
    fetchStatistics,
    updateReportStatus,
    deleteReport,
    refresh,
  };
}
