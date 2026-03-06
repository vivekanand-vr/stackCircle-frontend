/**
 * ReportsTable Component
 * Displays reports in a table with actions
 */

'use client';

import { useEffect, useState } from 'react';
import { SearchAlert } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import type { Report, ReportStatus } from '@/lib/types/report.types';
import { ConfirmationModal } from '@/components/ConfirmationModal';
import ReportsTableSkeleton from '@/components/shimmer/ReportsTableSkeleton';
import Empty from '../Empty';
import { ReportDetailsModal } from './ReportDetailsModal';
import { Button } from '@/components/ui/Button';
import { formatType } from '@/lib/utils/formatting';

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
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  useEffect(() => {
    if (!selectedReportId) return;
    const fresh = reports.find((report) => report.id === selectedReportId);
    if (fresh) {
      setSelectedReport(fresh);
    }
  }, [reports, selectedReportId]);

  const handleDeleteClick = (reportId: string) => {
    setSelectedReportId(reportId);
    setDeleteModalOpen(true);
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
  };

  const openDetails = (report: Report) => {
    setSelectedReportId(report.id);
    setSelectedReport(report);
    setIsDetailsOpen(true);
  };

  const closeDetails = () => {
    setIsDetailsOpen(false);
    setSelectedReport(null);
  };

  if (isLoading) {
    return <ReportsTableSkeleton />;
  }

  if (reports.length === 0) {
    return (
      <Empty
        title="No Reports Found"
        subtitle="There are no reports to display"
        icon={SearchAlert}
      />
    );
  }

  return (
    <>
      <div className="rounded-lg border border-base-300 bg-base-200 shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full table-auto text-sm">
            <colgroup>
              <col className="w-32" />
              <col className="w-auto" />
              <col className="w-40" />
              <col className="w-32" />
              <col className="w-36" />
              <col className="w-28" />
            </colgroup>
            <thead className="bg-base-300 text-base-content">
              <tr>
                <th className="px-4 py-3 text-left font-semibold">Type</th>
                <th className="px-4 py-3 text-left font-semibold">Content</th>
                <th className="px-4 py-3 text-left font-semibold">Reporter</th>
                <th className="px-4 py-3 text-left font-semibold">Status</th>
                <th className="px-4 py-3 text-left font-semibold">Date</th>
                <th className="px-4 py-3 text-left font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((report) => (
                <tr
                  key={report.id}
                  className="border-t border-base-300 align-middle hover:bg-base-300/60"
                >
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center rounded-lg px-2.5 py-1 text-xs border whitespace-nowrap bg-base-200 text-base-content font-semibold border-base-300">
                      {formatType(report.type)}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="space-y-1">
                      <p className="text-base-content line-clamp-1">{report.reason}</p>
                      <span className="text-xs text-base-content/60">
                        {report.postId ? `Post #${report.postId}` : `Comment #${report.commentId}`}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-base-content">{report.reporterId}</td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center rounded-lg px-2.5 py-1 text-xs border whitespace-nowrap bg-base-200 text-base-content font-semibold border-base-300">
                      {report.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-base-content/60 whitespace-nowrap">
                    {formatDistanceToNow(new Date(report.createdAt), { addSuffix: true })}
                  </td>
                  <td className="px-4 py-3">
                    <Button variant="secondary" size="sm" onClick={() => openDetails(report)}>
                      View
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="flex flex-col gap-3 border-t border-base-300 p-4 text-sm text-base-content/70 md:flex-row md:items-center md:justify-between">
            <div>
              Showing page {currentPage} of {totalPages} ({totalCount} total)
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="rounded-md border border-base-300 bg-base-100 px-3 py-1.5 text-base-content hover:bg-base-300 disabled:opacity-50"
              >
                Previous
              </button>
              <button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="rounded-md border border-base-300 bg-base-100 px-3 py-1.5 text-base-content hover:bg-base-300 disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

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

      <ReportDetailsModal
        isOpen={isDetailsOpen}
        report={selectedReport}
        onClose={closeDetails}
        onStatusChange={handleStatusChange}
        onDelete={(id) => {
          handleDeleteClick(id);
          closeDetails();
        }}
        isUpdating={isUpdating}
        isDeleting={isDeleting}
      />
    </>
  );
}