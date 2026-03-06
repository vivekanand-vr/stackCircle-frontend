/**
 * ReportsTable Component
 * Displays reports in a table with actions
 */

'use client';

import { useState, useEffect, useRef, useLayoutEffect } from 'react';
import { MoreVertical, SearchAlert, Trash2 } from 'lucide-react';
import { createPortal } from 'react-dom';
import { formatDistanceToNow } from 'date-fns';
import type { Report, ReportStatus } from '@/lib/types/report.types';
import { ConfirmationModal } from '@/components/ConfirmationModal';
import ReportsTableSkeleton from '@/components/shimmer/ReportsTableSkeleton';
import Empty from '../Empty';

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

/** ---------- Tailwind helpers ---------- */
const BADGE_BASE =
  'inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-semibold border whitespace-nowrap';

const getStatusBadgeClass = (status: ReportStatus): string => {
  switch (status) {
    case 'PENDING':
      return `${BADGE_BASE} bg-base-200 text-warning border-warning/50`;
    case 'REVIEWING':
      return `${BADGE_BASE} bg-base-200 text-info border-base-300`;
    case 'RESOLVED':
      return `${BADGE_BASE} bg-base-200 text-success border-success/50`;
    case 'DISMISSED':
    default:
      return `${BADGE_BASE} bg-base-200 text-base-content/70 border-base-300`;
  }
};

const getTypeBadgeClass = (type: string): string => {
  switch (type) {
    case 'SPAM':
    case 'OFFENSIVE':
    case 'HARASSMENT':
      return `${BADGE_BASE} bg-base-200 text-error border-error/50`;
    case 'MISINFORMATION':
      return `${BADGE_BASE} bg-base-200 text-warning border-warning/50`;
    case 'COPYRIGHT':
      return `${BADGE_BASE} bg-base-200 text-info border-base-300`;
    case 'OFF_TOPIC':
    case 'OTHER':
    default:
      return `${BADGE_BASE} bg-base-200 text-base-content/70 border-base-300`;
  }
};

const formatType = (type: string): string => {
  return type
    .split('_')
    .map((word) => word.charAt(0) + word.slice(1).toLowerCase())
    .join(' ');
};

// TODO: Replace with Simple Dropdown from UI library once available, to unify with other dropdowns and get better accessibility

/** ---------- Portal dropdown component ---------- */
type PortalMenuProps = {
  anchorEl: HTMLElement | null;
  isOpen: boolean;
  onClose: () => void;
  width?: number; // px
  children: React.ReactNode;
};

function PortalMenu({ anchorEl, isOpen, onClose, width = 160, children }: PortalMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ top: number; left: number }>({ top: 0, left: 0 });

  useLayoutEffect(() => {
    if (!isOpen || !anchorEl) return;
    const rect = anchorEl.getBoundingClientRect();
    const gap = 8;

    // Position the menu **below** the trigger, end-aligned (right edges)
    const top = rect.bottom + gap;
    let left = rect.right - width;

    // Keep within viewport
    left = Math.max(8, Math.min(left, window.innerWidth - width - 8));

    setPos({ top, left });
  }, [isOpen, anchorEl, width]);

  useEffect(() => {
    if (!isOpen) return;
    const handleDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (menuRef.current?.contains(target) || anchorEl?.contains(target)) return;
      onClose();
    };
    const handleClose = () => onClose();

    document.addEventListener('mousedown', handleDown);
    window.addEventListener('resize', handleClose);
    // capture scrolls in nested containers too
    window.addEventListener('scroll', handleClose, true);

    return () => {
      document.removeEventListener('mousedown', handleDown);
      window.removeEventListener('resize', handleClose);
      window.removeEventListener('scroll', handleClose, true);
    };
  }, [isOpen, anchorEl, onClose]);

  if (!isOpen) return null;

  return createPortal(
    <div
      ref={menuRef}
      style={{
        position: 'fixed',
        top: pos.top,
        left: pos.left,
        width,
        zIndex: 9999,
      }}
      className="rounded-lg border border-base-300 bg-base-100 shadow-xl"
    >
      <div className="py-1 animate-in fade-in slide-in-from-top-2 duration-150">{children}</div>
    </div>,
    document.body
  );
}

/** ---------- Main component ---------- */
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

  // shared portal menu state
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const [menuAnchor, setMenuAnchor] = useState<HTMLElement | null>(null);

  const handleDeleteClick = (reportId: string) => {
    setSelectedReportId(reportId);
    setDeleteModalOpen(true);
    setOpenDropdownId(null);
    setMenuAnchor(null);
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
    setMenuAnchor(null);
  };

  const toggleDropdown = (reportId: string, e?: React.MouseEvent<HTMLButtonElement>) => {
    if (openDropdownId === reportId) {
      setOpenDropdownId(null);
      setMenuAnchor(null);
    } else {
      setOpenDropdownId(reportId);
      setMenuAnchor(e?.currentTarget ?? null);
    }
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
      {/* Desktop Table */}
      <div className="hidden lg:block rounded-lg border border-base-300 bg-base-200 shadow-sm overflow-visible">
        <div className="overflow-x-auto">
          <table className="w-full table-auto">
            <colgroup>
              <col className="w-32" />
              <col className="w-auto" />
              <col className="w-40" />
              <col className="w-32" />
              <col className="w-36" />
              <col className="w-28" />
            </colgroup>
            <thead className="bg-base-300 text-left">
              <tr>
                <th className="px-4 py-3 text-sm font-semibold text-base-content">Type</th>
                <th className="px-4 py-3 text-sm font-semibold text-base-content">Content</th>
                <th className="px-4 py-3 text-sm font-semibold text-base-content">Reporter</th>
                <th className="px-4 py-3 text-sm font-semibold text-base-content">Status</th>
                <th className="px-4 py-3 text-sm font-semibold text-base-content">Date</th>
                <th className="px-4 py-3 text-center text-sm font-semibold text-base-content">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {reports.map((report) => (
                <tr
                  key={report.id}
                  className="border-b border-base-300 align-middle transition-colors hover:bg-base-300/70"
                >
                  <td className="px-4 py-3 align-middle">
                    <span className={getTypeBadgeClass(report.type)}>
                      {formatType(report.type)}
                    </span>
                  </td>
                  <td className="px-4 py-3 align-middle">
                    <div className="min-w-0">
                      <p className="line-clamp-2 text-sm text-base-content">{report.reason}</p>
                      <span className="text-xs text-base-content/60">
                        {report.postId || report.commentId}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 align-middle">
                    <span className="block truncate text-sm text-base-content">
                      {report.reporterId}
                    </span>
                  </td>
                  <td className="px-4 py-3 align-middle">
                    <span className={getStatusBadgeClass(report.status)}>{report.status}</span>
                  </td>
                  <td className="px-4 py-3 align-middle">
                    <span className="whitespace-nowrap text-sm text-base-content/60">
                      {formatDistanceToNow(new Date(report.createdAt), { addSuffix: true })}
                    </span>
                  </td>
                  <td className="relative px-4 py-3 text-center align-middle">
                    <button
                      onClick={(e) => toggleDropdown(report.id, e)}
                      disabled={isUpdating || isDeleting}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-md text-base-content/80 hover:bg-base-300 focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50"
                      aria-label="Open actions"
                    >
                      <MoreVertical className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between border-t border-base-300 p-4">
            <div className="text-sm text-base-content/60">
              Showing page {currentPage} of {totalPages} ({totalCount} total)
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="inline-flex items-center rounded-md border border-base-300 bg-base-100 px-3 py-1.5 text-sm text-base-content hover:bg-base-300 disabled:opacity-40"
              >
                Previous
              </button>
              <button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="inline-flex items-center rounded-md border border-base-300 bg-base-100 px-3 py-1.5 text-sm text-base-content hover:bg-base-300 disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Mobile Cards */}
      <div className="space-y-4 lg:hidden">
        {reports.map((report) => (
          <div
            key={report.id}
            className="rounded-xl border border-base-300 bg-base-200 p-4 shadow-sm"
          >
            <div className="mb-3 flex items-start justify-between">
              <div className="flex flex-wrap gap-2">
                <span className={getTypeBadgeClass(report.type)}>{formatType(report.type)}</span>
                <span className={getStatusBadgeClass(report.status)}>{report.status}</span>
              </div>
              <div className="relative shrink-0">
                <button
                  onClick={(e) => toggleDropdown(report.id, e)}
                  disabled={isUpdating || isDeleting}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md text-base-content/80 hover:bg-base-300 focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50"
                  aria-label="Open actions"
                >
                  <MoreVertical className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <div>
                <p className="mb-1 text-sm text-base-content">{report.reason}</p>
                <span className="text-xs text-base-content/60">
                  {report.postId ? 'Post' : 'Comment'} #{report.postId || report.commentId}
                </span>
              </div>

              <div className="flex flex-row justify-between">
                <div className="text-sm text-base-content/80">
                  <span className="font-medium text-base-content">Reporter:</span>{' '}
                  {report.reporterId}
                </div>

                <span className="text-xs text-base-content/60">
                  {formatDistanceToNow(new Date(report.createdAt), { addSuffix: true })}
                </span>
              </div>
            </div>
          </div>
        ))}

        {/* Mobile Pagination */}
        {totalPages > 1 && (
          <div className="rounded-xl border border-base-300 bg-base-200 p-4 shadow-sm">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm text-base-content/60">
                Page {currentPage} of {totalPages}
              </span>
              <span className="text-sm text-base-content/60">{totalCount} total</span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="flex-1 rounded-md border border-base-300 bg-base-100 px-3 py-1.5 text-sm text-base-content hover:bg-base-300 disabled:opacity-40"
              >
                Previous
              </button>
              <button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="flex-1 rounded-md border border-base-300 bg-base-100 px-3 py-1.5 text-sm text-base-content hover:bg-base-300 disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {/* One shared portal menu (desktop + mobile) */}
      <PortalMenu
        isOpen={!!openDropdownId}
        anchorEl={menuAnchor}
        onClose={() => {
          setOpenDropdownId(null);
          setMenuAnchor(null);
        }}
        width={160} // Tailwind w-40
      >
        <div className="border-b border-base-300 px-3 py-2 text-xs font-semibold text-base-content/60">
          Update Status
        </div>
        {(['PENDING', 'REVIEWING', 'RESOLVED', 'DISMISSED'] as ReportStatus[]).map((status) => {
          const current = reports.find((r) => r.id === openDropdownId);
          const disabled = current?.status === status || isUpdating;
          return (
            <button
              key={status}
              onClick={() => {
                if (!openDropdownId) return;
                handleStatusChange(openDropdownId, status);
              }}
              disabled={disabled}
              className={`w-full px-3 py-2 text-left text-sm transition-colors ${
                disabled
                  ? 'cursor-not-allowed text-base-content/50'
                  : 'text-base-content hover:bg-base-300'
              }`}
            >
              {status}
            </button>
          );
        })}
        <div className="mt-1 border-t border-base-300" />
        <button
          onClick={() => {
            if (!openDropdownId) return;
            handleDeleteClick(openDropdownId);
          }}
          disabled={isDeleting}
          className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-error hover:bg-base-300 disabled:opacity-50"
        >
          <Trash2 className="h-4 w-4" />
          Delete
        </button>
      </PortalMenu>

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