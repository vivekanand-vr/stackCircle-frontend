/**
 * SystemAnnouncementViewModal Component
 * Modal for viewing system announcement notifications
 */

'use client';

import { X, Megaphone } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { formatDistanceToNow } from '@/lib/utils/formatting';

interface SystemAnnouncementViewModalProps {
  isOpen: boolean;
  onClose: () => void;
  message: string;
  createdAt: string;
  senderName?: string;
}

export function SystemAnnouncementViewModal({
  isOpen,
  onClose,
  message,
  createdAt,
  senderName = 'System',
}: SystemAnnouncementViewModalProps) {
  if (!isOpen) return null;

  return (
    <>
      {/* Modal */}
      <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-3 sm:p-4 bg-black/60">
        <div
          className="relative bg-base-100 rounded-xl sm:rounded-2xl shadow-2xl border border-base-300 w-full max-w-[95vw] sm:max-w-lg animate-scale-in"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-3 sm:p-5 border-b border-base-300">
            <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Megaphone className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="text-base sm:text-xl font-bold text-base-content truncate">
                  System Announcement
                </h2>
                <p className="text-xs sm:text-sm text-base-content/60 truncate">
                  {senderName} • {formatDistanceToNow(createdAt)}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="btn btn-ghost btn-sm btn-circle shrink-0 ml-2"
              aria-label="Close modal"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="p-3 sm:p-5">
            <div className="p-3 sm:p-4 rounded-lg bg-base-200 border border-base-300">
              <p className="text-sm sm:text-base text-base-content whitespace-pre-wrap wrap-break-word leading-relaxed">
                {message}
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
