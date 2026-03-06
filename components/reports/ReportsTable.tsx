/**
 * ReportsTable Component
 * Displays reports in a table with actions
 */

'use client';

import { useState } from 'react';
import { MoreVertical, Trash2, MessageSquare, FileText, User } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import type { Report, ReportStatus } from '@/lib/types/report.types';
import { ConfirmationModal } from '@/components/ConfirmationModal';

interface ReportsTableProps {
  reports: Report[];
  isLoading: boolean;
  isUpdating: boolean;
  isDeleting: boolean;
  currentPage: number;
  totalPages: number;
  totalCount: number;
  onPageChange: (page: number) => void;
  onStatusUpdate: (reportId: string, status: ReportStatus) => void;
  onDelete: (reportId: string) => void;
}

const getStatusBadgeClass = (status: ReportStatus): string => {
  switch (status) {
    case 'PENDING':
      return 'badge-warning';
    case 'REVIEWING':
      return 'badge-info';
    case 'RESOLVED':
      return 'badge-success';
    case 'DISMISSED':
      return 'badge-ghost';
    default:
      return 'badge-ghost';
  }
};

const getTypeBadgeClass = (type: string): string => {
  switch (type) {
    case 'SPAM':
      return 'badge-error';
    case 'OFFENSIVE':
      return 'badge-error';
    case 'HARASSMENT':
      return 'badge-error';
    case 'MISINFORMATION':
      return 'badge-warning';
    case 'COPYRIGHT':
      return 'badge-info';
    case 'OFF_TOPIC':
      return 'badge-ghost';
    case 'OTHER':
      return 'badge-ghost';
    default:
      return 'badge-ghost';
  }
};

const formatType = (type: string): string => {
  return type
    .split('_')
    .map((word) => word.charAt(0) + word.slice(1).toLowerCase())
    .join(' ');
};

export default function ReportsTable({
  reports,
  isLoading,
  isUpdating,
  isDeleting,
  currentPage,
  totalPages,
  totalCount,
  onPageChange,
  onStatusUpdate,
  onDelete,
}: ReportsTableProps) {
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedReportId, setSelectedReportId] = useState<string | null>(null);
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);

  const handleDeleteClick = (reportId: string) => {
    setSelectedReportId(reportId);
    setDeleteModalOpen(true);
    setOpenDropdownId(null);
  };

  const handleConfirmDelete = () => {
    if (selectedReportId) {
      onDelete(selectedReportId);
      setDeleteModalOpen(false);
      setSelectedReportId(null);
    }
  };

  const handleStatusChange = (reportId: string, status: ReportStatus) => {
    onStatusUpdate(reportId, status);
    setOpenDropdownId(null);
  };

  const toggleDropdown = (reportId: string) => {
    setOpenDropdownId(openDropdownId === reportId ? null : reportId);
  };

  if (isLoading) {
    return (
      <div className="card bg-base-200 border border-base-300 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="table w-full">
            <thead className="bg-base-300">
              <tr>
                <th className="text-base-content font-semibold">Type</th>
                <th className="text-base-content font-semibold">Content</th>
                <th className="text-base-content font-semibold">Reporter</th>
                <th className="text-base-content font-semibold">Status</th>
                <th className="text-base-content font-semibold">Date</th>
                <th className="text-base-content font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: 5 }).map((_, i) => (
                <tr key={i} className="animate-pulse">
                  <td>
                    <div className="h-6 w-20 bg-base-300 rounded" />
                  </td>
                  <td>
                    <div className="h-4 w-full max-w-md bg-base-300 rounded" />
                  </td>
                  <td>
                    <div className="h-4 w-24 bg-base-300 rounded" />
                  </td>
                  <td>
                    <div className="h-6 w-20 bg-base-300 rounded" />
                  </td>
                  <td>
                    <div className="h-4 w-20 bg-base-300 rounded" />
                  </td>
                  <td>
                    <div className="h-8 w-8 bg-base-300 rounded" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (reports.length === 0) {
    return (
      <div className="card bg-base-200 border border-base-300 rounded-xl p-12">
        <div className="flex flex-col items-center justify-center text-center">
          <MessageSquare className="w-16 h-16 text-base-content/20 mb-4" />
          <h3 className="text-xl font-semibold text-base-content mb-2">No Reports Found</h3>
          <p className="text-base-content/60">
            There are no reports matching your current filters.
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Desktop Table */}
      <div className="hidden lg:block card bg-base-200 border border-base-300 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="table table-fixed w-full">
            <colgroup>
              <col className="w-28" /> {/* Type */}
              <col className="w-auto" /> {/* Content - flexible */}
              <col className="w-40" /> {/* Reporter */}
              <col className="w-32" /> {/* Status */}
              <col className="w-44" /> {/* Date */}
              <col className="w-20" /> {/* Actions */}
            </colgroup>
            <thead className="bg-base-300">
              <tr>
                <th className="text-base-content font-semibold px-4 py-3">Type</th>
                <th className="text-base-content font-semibold px-4 py-3">Content</th>
                <th className="text-base-content font-semibold px-4 py-3">Reporter</th>
                <th className="text-base-content font-semibold px-4 py-3">Status</th>
                <th className="text-base-content font-semibold px-4 py-3">Date</th>
                <th className="text-base-content font-semibold px-4 py-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((report) => (
                <tr
                  key={report.id}
                  className="hover:bg-base-300/50 transition-colors border-b border-base-300"
                >
                  <td className="px-4 py-3">
                    <span
                      className={`badge ${getTypeBadgeClass(report.type)} badge-sm whitespace-nowrap`}
                    >
                      {formatType(report.type)}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-start gap-2">
                      {report.postId ? (
                        <FileText className="w-4 h-4 text-base-content/60 shrink-0 mt-0.5" />
                      ) : (
                        <MessageSquare className="w-4 h-4 text-base-content/60 shrink-0 mt-0.5" />
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-base-content line-clamp-2 wrap-break-word">
                          {report.reason}
                        </p>
                        <span className="text-xs text-base-content/50">
                          {report.postId ? 'Post' : 'Comment'} #{report.postId || report.commentId}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-base-content/60 shrink-0" />
                      <span className="text-sm text-base-content truncate">
                        {report.reporterId}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`badge ${getStatusBadgeClass(report.status)} badge-sm whitespace-nowrap`}
                    >
                      {report.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm text-base-content/60 whitespace-nowrap">
                      {formatDistanceToNow(new Date(report.createdAt), { addSuffix: true })}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <div className="relative">
                      <button
                        onClick={() => toggleDropdown(report.id)}
                        className="btn btn-ghost btn-sm btn-circle"
                        disabled={isUpdating || isDeleting}
                      >
                        <MoreVertical className="w-4 h-4" />
                      </button>

                      {openDropdownId === report.id && (
                        <div className="absolute right-0 top-full mt-1 z-10 bg-base-100 border border-base-300 rounded-lg shadow-lg py-1 w-40">
                          <div className="px-3 py-2 text-xs font-semibold text-base-content/60 border-b border-base-300">
                            Update Status
                          </div>
                          {(
                            ['PENDING', 'REVIEWING', 'RESOLVED', 'DISMISSED'] as ReportStatus[]
                          ).map((status) => (
                            <button
                              key={status}
                              onClick={() => handleStatusChange(report.id, status)}
                              disabled={status === report.status || isUpdating}
                              className={`w-full px-3 py-2 text-left text-sm hover:bg-base-200 transition-colors ${
                                status === report.status
                                  ? 'text-base-content/40 cursor-not-allowed'
                                  : 'text-base-content'
                              }`}
                            >
                              {status}
                            </button>
                          ))}
                          <div className="border-t border-base-300 mt-1" />
                          <button
                            onClick={() => handleDeleteClick(report.id)}
                            disabled={isDeleting}
                            className="w-full px-3 py-2 text-left text-sm text-error hover:bg-base-200 transition-colors flex items-center gap-2"
                          >
                            <Trash2 className="w-4 h-4" />
                            Delete
                          </button>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between p-4 border-t border-base-300">
            <div className="text-sm text-base-content/60">
              Showing page {currentPage} of {totalPages} ({totalCount} total)
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="btn btn-sm btn-ghost"
              >
                Previous
              </button>
              <button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="btn btn-sm btn-ghost"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Mobile Cards */}
      <div className="lg:hidden space-y-4">
        {reports.map((report) => (
          <div key={report.id} className="card bg-base-200 border border-base-300 rounded-xl p-4">
            <div className="flex items-start justify-between mb-3">
              <div className="flex gap-2">
                <span className={`badge ${getTypeBadgeClass(report.type)} badge-sm`}>
                  {formatType(report.type)}
                </span>
                <span className={`badge ${getStatusBadgeClass(report.status)} badge-sm`}>
                  {report.status}
                </span>
              </div>
              <div className="relative">
                <button
                  onClick={() => toggleDropdown(report.id)}
                  className="btn btn-ghost btn-sm btn-circle"
                  disabled={isUpdating || isDeleting}
                >
                  <MoreVertical className="w-4 h-4" />
                </button>

                {openDropdownId === report.id && (
                  <div className="absolute right-0 top-full mt-1 z-10 bg-base-100 border border-base-300 rounded-lg shadow-lg py-1 w-40">
                    <div className="px-3 py-2 text-xs font-semibold text-base-content/60 border-b border-base-300">
                      Update Status
                    </div>
                    {(['PENDING', 'REVIEWING', 'RESOLVED', 'DISMISSED'] as ReportStatus[]).map(
                      (status) => (
                        <button
                          key={status}
                          onClick={() => handleStatusChange(report.id, status)}
                          disabled={status === report.status || isUpdating}
                          className={`w-full px-3 py-2 text-left text-sm hover:bg-base-200 transition-colors ${
                            status === report.status
                              ? 'text-base-content/40 cursor-not-allowed'
                              : 'text-base-content'
                          }`}
                        >
                          {status}
                        </button>
                      )
                    )}
                    <div className="border-t border-base-300 mt-1" />
                    <button
                      onClick={() => handleDeleteClick(report.id)}
                      disabled={isDeleting}
                      className="w-full px-3 py-2 text-left text-sm text-error hover:bg-base-200 transition-colors flex items-center gap-2"
                    >
                      <Trash2 className="w-4 h-4" />
                      Delete
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-start gap-2">
                {report.postId ? (
                  <FileText className="w-4 h-4 text-base-content/60 shrink-0 mt-0.5" />
                ) : (
                  <MessageSquare className="w-4 h-4 text-base-content/60 shrink-0 mt-0.5" />
                )}
                <p className="text-sm text-base-content flex-1">{report.reason}</p>
              </div>

              <div className="flex items-center gap-2 text-sm text-base-content/60">
                <User className="w-4 h-4" />
                <span>Reporter: {report.reporterId}</span>
              </div>

              <div className="text-xs text-base-content/50">
                {formatDistanceToNow(new Date(report.createdAt), { addSuffix: true })}
              </div>
            </div>
          </div>
        ))}

        {/* Mobile Pagination */}
        {totalPages > 1 && (
          <div className="card bg-base-200 border border-base-300 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-base-content/60">
                Page {currentPage} of {totalPages}
              </span>
              <span className="text-sm text-base-content/60">{totalCount} total</span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="btn btn-sm flex-1"
              >
                Previous
              </button>
              <button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="btn btn-sm flex-1"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      <ConfirmationModal
        isOpen={deleteModalOpen}
        onClose={() => {
          setDeleteModalOpen(false);
          setSelectedReportId(null);
        }}
        onConfirm={handleConfirmDelete}
        title="Delete Report"
        description="Are you sure you want to delete this report? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        variant="danger"
      />
    </>
  );
}
