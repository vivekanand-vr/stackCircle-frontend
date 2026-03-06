/**
 * Report Types
 * Type definitions for content reporting system
 */

export type ReportType =
  | 'SPAM'
  | 'OFFENSIVE'
  | 'HARASSMENT'
  | 'MISINFORMATION'
  | 'COPYRIGHT'
  | 'OFF_TOPIC'
  | 'OTHER';

export type ReportStatus = 'PENDING' | 'REVIEWING' | 'RESOLVED' | 'DISMISSED';

export interface Report {
  id: string;
  type: ReportType;
  reason: string;
  status: ReportStatus;
  resolution?: string;
  reporterId: string;
  reporter: {
    id: string;
    username: string;
    firstName?: string;
    lastName?: string;
    profileImage?: string;
  };
  postId?: string;
  post?: {
    id: string;
    title: string;
    authorId: string;
  };
  commentId?: string;
  comment?: {
    id: string;
    content: string;
    authorId: string;
  };
  systemUserId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ReportStatistics {
  totalReports: number;
  pendingReports: number;
  reviewingReports: number;
  resolvedReports: number;
  dismissedReports: number;
  reportsByType: {
    SPAM: number;
    OFFENSIVE: number;
    HARASSMENT: number;
    MISINFORMATION: number;
    COPYRIGHT: number;
    OFF_TOPIC: number;
    OTHER: number;
  };
}

export interface CreateReportData {
  type: ReportType;
  reason: string;
}

export interface UpdateReportStatusData {
  status: ReportStatus;
  resolution?: string;
}

export interface ReportFilters {
  status?: ReportStatus;
  type?: ReportType;
  reporterId?: string;
  postId?: string;
  commentId?: string;
  page?: number;
  limit?: number;
}
