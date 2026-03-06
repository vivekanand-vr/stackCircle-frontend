/**
 * Report Service
 *
 * Handles report-related API calls
 */

import apiClient from '@/lib/api/client';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import type { ApiResponse, PaginatedResponse } from '@/lib/types/common.types';
import type {
  Report,
  ReportStatistics,
  CreateReportData,
  UpdateReportStatusData,
  ReportFilters,
} from '@/lib/types/report.types';

export const ReportService = {
  /**
   * Report a post
   * Endpoint: POST /reports/posts/:postId
   */
  async reportPost(postId: string, data: CreateReportData): Promise<Report> {
    const response = await apiClient.post<ApiResponse<Report>>(
      API_ENDPOINTS.REPORTS.POST(postId),
      data
    );

    if (response.data.success && response.data.data) {
      return response.data.data;
    }

    throw new Error(response.data.message || 'Failed to report post');
  },

  /**
   * Report a comment
   * Endpoint: POST /reports/comments/:commentId
   */
  async reportComment(commentId: string, data: CreateReportData): Promise<Report> {
    const response = await apiClient.post<ApiResponse<Report>>(
      API_ENDPOINTS.REPORTS.COMMENT(commentId),
      data
    );

    if (response.data.success && response.data.data) {
      return response.data.data;
    }

    throw new Error(response.data.message || 'Failed to report comment');
  },

  /**
   * Get all reports with filters (system users only)
   * Endpoint: GET /reports
   */
  async getReports(filters?: ReportFilters): Promise<{
    reports: Report[];
    total: number;
    page: number;
    totalPages: number;
  }> {
    const queryParams = new URLSearchParams();
    if (filters?.status) queryParams.append('status', filters.status);
    if (filters?.type) queryParams.append('type', filters.type);
    if (filters?.reporterId) queryParams.append('reporterId', filters.reporterId);
    if (filters?.postId) queryParams.append('postId', filters.postId);
    if (filters?.commentId) queryParams.append('commentId', filters.commentId);
    if (filters?.page) queryParams.append('page', filters.page.toString());
    if (filters?.limit) queryParams.append('limit', filters.limit.toString());

    const response = await apiClient.get<
      ApiResponse<{ reports: Report[]; total: number; page: number; totalPages: number }>
    >(`${API_ENDPOINTS.REPORTS.BASE}?${queryParams.toString()}`);

    if (response.data.success && response.data.data) {
      return response.data.data;
    }

    throw new Error(response.data.message || 'Failed to fetch reports');
  },

  /**
   * Get report statistics (system users only)
   * Endpoint: GET /reports/statistics
   */
  async getStatistics(): Promise<ReportStatistics> {
    const response = await apiClient.get<ApiResponse<ReportStatistics>>(
      API_ENDPOINTS.REPORTS.STATISTICS
    );

    if (response.data.success && response.data.data) {
      return response.data.data;
    }

    throw new Error(response.data.message || 'Failed to fetch statistics');
  },

  /**
   * Get report by ID (system users only)
   * Endpoint: GET /reports/:id
   */
  async getReportById(reportId: string): Promise<Report> {
    const response = await apiClient.get<ApiResponse<Report>>(
      API_ENDPOINTS.REPORTS.BY_ID(reportId)
    );

    if (response.data.success && response.data.data) {
      return response.data.data;
    }

    throw new Error(response.data.message || 'Failed to fetch report');
  },

  /**
   * Update report status (system users only)
   * Endpoint: PATCH /reports/:id/status
   */
  async updateReportStatus(reportId: string, data: UpdateReportStatusData): Promise<Report> {
    const response = await apiClient.patch<ApiResponse<Report>>(
      API_ENDPOINTS.REPORTS.STATUS(reportId),
      data
    );

    if (response.data.success && response.data.data) {
      return response.data.data;
    }

    throw new Error(response.data.message || 'Failed to update report status');
  },

  /**
   * Delete report (system users only)
   * Endpoint: DELETE /reports/:id
   */
  async deleteReport(reportId: string): Promise<void> {
    const response = await apiClient.delete<ApiResponse<void>>(
      API_ENDPOINTS.REPORTS.BY_ID(reportId)
    );

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to delete report');
    }
  },
};
