/**
 * ReportModal Component
 * Modal for submitting content reports
 */

'use client';

import { useState } from 'react';
import { X, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import type { ReportType, CreateReportData } from '@/lib/types/report.types';

interface ReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CreateReportData) => Promise<void>;
  isSubmitting: boolean;
  error: string | null;
  contentType: 'post' | 'comment';
}

const REPORT_TYPES: { value: ReportType; label: string; description: string }[] = [
  {
    value: 'SPAM',
    label: 'Spam or Advertising',
    description: 'Unsolicited promotional content or spam',
  },
  {
    value: 'OFFENSIVE',
    label: 'Offensive Content',
    description: 'Inappropriate or offensive material',
  },
  {
    value: 'HARASSMENT',
    label: 'Harassment or Hate Speech',
    description: 'Bullying, harassment, or discriminatory content',
  },
  {
    value: 'MISINFORMATION',
    label: 'Misinformation',
    description: 'False or misleading information',
  },
  {
    value: 'COPYRIGHT',
    label: 'Copyright Violation',
    description: 'Unauthorized use of copyrighted material',
  },
  {
    value: 'OFF_TOPIC',
    label: 'Off-Topic',
    description: 'Content not relevant to the discussion',
  },
  {
    value: 'OTHER',
    label: 'Other',
    description: 'Other policy violations',
  },
];

export default function ReportModal({
  isOpen,
  onClose,
  onSubmit,
  isSubmitting,
  error,
  contentType,
}: ReportModalProps) {
  const [selectedType, setSelectedType] = useState<ReportType | null>(null);
  const [reason, setReason] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async () => {
    if (!selectedType || !reason.trim()) return;

    await onSubmit({
      type: selectedType,
      reason: reason.trim(),
    });

    // Reset form on success
    setSelectedType(null);
    setReason('');
  };

  const handleClose = () => {
    setSelectedType(null);
    setReason('');
    onClose();
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-50 animate-in fade-in duration-200"
        onClick={handleClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <div
          className="relative bg-base-100 rounded-xl shadow-2xl border border-base-300 max-w-2xl w-full max-h-[85vh] overflow-hidden pointer-events-auto animate-in zoom-in-95 fade-in duration-200"
          role="dialog"
          aria-modal="true"
          aria-labelledby="report-modal-title"
        >
          {/* Header */}
          <div className="sticky top-0 bg-base-100 border-b border-base-300 p-4 sm:p-6 z-10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-error/10 flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-error" />
                </div>
                <div>
                  <h2
                    id="report-modal-title"
                    className="text-xl sm:text-2xl font-bold text-base-content"
                  >
                    Report {contentType === 'post' ? 'Post' : 'Comment'}
                  </h2>
                  <p className="text-sm text-base-content/60">Help us maintain a safe community</p>
                </div>
              </div>
              <button
                onClick={handleClose}
                className="text-base-content/60 hover:text-base-content transition-colors p-2 rounded-lg hover:bg-base-200"
                aria-label="Close modal"
                disabled={isSubmitting}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="overflow-y-auto max-h-96 p-4 sm:p-6">
            {/* Error Message */}
            {error && (
              <div className="mb-4 p-3 bg-error/10 border border-error/30 rounded-lg text-error text-sm">
                {error}
              </div>
            )}

            {/* Report Type Selection */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-base-content mb-3">
                Select reason for reporting *
              </label>
              <div className="space-y-2">
                {REPORT_TYPES.map((type) => (
                  <button
                    key={type.value}
                    onClick={() => setSelectedType(type.value)}
                    disabled={isSubmitting}
                    className={`w-full text-left p-3 sm:p-4 rounded-lg border-2 transition-all ${
                      selectedType === type.value
                        ? 'border-primary bg-primary/10'
                        : 'border-base-300 bg-base-200 hover:border-primary/50'
                    } disabled:opacity-50 disabled:cursor-not-allowed`}
                  >
                    <div className="font-semibold text-base-content text-sm sm:text-base">
                      {type.label}
                    </div>
                    <div className="text-xs sm:text-sm text-base-content/60 mt-1">
                      {type.description}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Reason Text Area */}
            <div>
              <label
                htmlFor="report-reason"
                className="block text-sm font-semibold text-base-content mb-2"
              >
                Additional details *
                <span className="text-base-content/60 font-normal ml-2">
                  ({reason.length}/1000 characters)
                </span>
              </label>
              <textarea
                id="report-reason"
                value={reason}
                onChange={(e) => setReason(e.target.value.slice(0, 1000))}
                placeholder="Please provide specific details about why you're reporting this content..."
                className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-base-200 text-base-content rounded-lg border border-base-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none text-sm sm:text-base"
                rows={5}
                disabled={isSubmitting}
                minLength={10}
                maxLength={1000}
                required
              />
              <p className="text-xs text-base-content/60 mt-2">Minimum 10 characters required</p>
            </div>
          </div>

          {/* Footer */}
          <div className="sticky bottom-0 bg-base-100 border-t border-base-300 p-4 flex flex-col-reverse sm:flex-row justify-end gap-3">
            <Button
              onClick={handleClose}
              variant="ghost"
              size="md"
              disabled={isSubmitting}
              className="w-full sm:w-auto"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSubmit}
              variant="primary"
              size="md"
              disabled={!selectedType || reason.trim().length < 10 || isSubmitting}
              loading={isSubmitting}
              className="w-full sm:w-auto"
            >
              {isSubmitting ? 'Submitting...' : 'Submit Report'}
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
