'use client';

import { X, ShieldAlert, Trash2 } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { Button } from '@/components/ui/Button';
import { Dropdown } from '@/components/ui/Dropdown';
import type { Report, ReportStatus } from '@/lib/types/report.types';
import { formatType } from '@/lib/utils/formatting';

interface ReportDetailsModalProps {
  isOpen: boolean;
  report: Report | null;
  onClose: () => void;
  onStatusChange: (reportId: string, status: ReportStatus) => void;
  onDelete: (reportId: string) => void;
  isUpdating?: boolean;
  isDeleting?: boolean;
}

export function ReportDetailsModal({
  isOpen,
  report,
  onClose,
  onStatusChange,
  onDelete,
  isUpdating = false,
  isDeleting = false,
}: ReportDetailsModalProps) {
  if (!isOpen || !report) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <div className="bg-base-100 rounded-xl shadow-xl max-w-lg w-full border border-base-300">
        <div className="flex items-center justify-between p-5 border-b border-base-300">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-primary" />
            <h2 className="text-lg sm:text-xl font-semibold text-base-content">Report Details</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-base-200 rounded-lg transition-colors"
            aria-label="Close"
            disabled={isDeleting || isUpdating}
          >
            <X className="w-5 h-5 text-base-content/60" />
          </button>
        </div>

        <div className="p-3 sm:p-5 space-y-4 text-sm text-base-content">
          <div className="space-y-1">
            <p className="text-base-content font-medium">Reason</p>
            <p className="rounded-lg h-20 sm:h-24 overflow-auto border border-base-300 bg-base-200 px-3 py-2 text-base-content">
              {report.reason}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <p className="text-sm text-base-content/60">Reporter</p>
              <p className="text-base-content font-medium break-all">{report.reporterId}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-base-content/60">Content</p>
              <p className="text-base-content font-medium">
                {report.postId ? `Post #${report.postId}` : `Comment #${report.commentId}`}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-base-content/60">Status</p>
              <div className="flex items-center gap-2">
                <Dropdown
                  value={report.status}
                  onChange={(value) => {
                    if (isUpdating) return;
                    onStatusChange(report.id, value as ReportStatus);
                  }}
                  options={(
                    ['PENDING', 'REVIEWING', 'RESOLVED', 'DISMISSED'] as ReportStatus[]
                  ).map((status) => ({ value: status, label: status }))}
                  className={`${isUpdating ? 'pointer-events-none opacity-60' : ''} min-w-28`}
                />
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-base-content/60">Created</p>
              <p className="text-base-content/80 whitespace-nowrap">
                {formatDistanceToNow(new Date(report.createdAt), { addSuffix: true })}
              </p>
            </div>
          </div>

          {report.postId || report.commentId ? (
            <div className="space-y-1">
              <p className="text-sm text-base-content/60">Content ID</p>
              <p className="rounded-lg border border-base-300 px-3 py-2 text-base-content">
                {report.postId || report.commentId}
              </p>
            </div>
          ) : null}
        </div>

        <div className="flex items-center justify-end gap-3 px-3 py-3 sm:px-5 sm:py-4">
          <Button variant="ghost" onClick={onClose} disabled={isDeleting || isUpdating}>
            Close
          </Button>
          <Button
            variant="danger"
            onClick={() => onDelete(report.id)}
            disabled={isDeleting}
            loading={isDeleting}
            iconLeft={<Trash2 className="w-4 h-4" />}
          >
            Delete
          </Button>
        </div>
      </div>
    </div>
  );
}
