/**
 * SystemAnnouncementModal Component
 * Modal for creating system announcements (system users only)
 */

'use client';

import { FormEvent, ChangeEvent } from 'react';
import { X, Megaphone, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface SystemAnnouncementModalProps {
  isOpen: boolean;
  onClose: () => void;
  message: string;
  error: string;
  isSubmitting: boolean;
  characterCount: number;
  maxLength: number;
  minLength: number;
  onMessageChange: (e: ChangeEvent<HTMLTextAreaElement>) => void;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
}

export function SystemAnnouncementModal({
  isOpen,
  onClose,
  message,
  error,
  isSubmitting,
  characterCount,
  maxLength,
  minLength,
  onMessageChange,
  onSubmit,
}: SystemAnnouncementModalProps) {
  if (!isOpen) return null;

  const isOverLimit = characterCount > maxLength;
  const isUnderLimit = characterCount > 0 && characterCount < minLength;
  const isValid = characterCount >= minLength && characterCount <= maxLength;

  const getCharacterCountColor = () => {
    if (isOverLimit) return 'text-error';
    if (isUnderLimit) return 'text-warning';
    if (characterCount > maxLength * 0.9) return 'text-warning';
    return 'text-base-content/60';
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
        <div
          className="relative bg-base-100 rounded-2xl shadow-2xl border border-base-300 w-full max-w-2xl animate-scale-in"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-base-300">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Megaphone className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-base-content">System Announcement</h2>
                <p className="text-sm text-base-content/60">Send a notification to all users</p>
              </div>
            </div>
            <button
              onClick={onClose}
              disabled={isSubmitting}
              className="btn btn-ghost btn-sm btn-circle"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <form onSubmit={onSubmit}>
            <div className="p-6 space-y-4">
              {/* Info Message */}
              <div className="p-4 rounded-lg bg-info/10 border border-info/20">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-info shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm text-base-content">
                      This announcement will be sent as a notification to <strong>all users</strong>
                      . Use this feature responsibly for important system-wide messages only.
                    </p>
                  </div>
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="p-3 rounded-lg bg-error/10 border border-error/20 text-error text-sm">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                    <span>{error}</span>
                  </div>
                </div>
              )}

              {/* Message Textarea */}
              <div>
                <label
                  htmlFor="announcement-message"
                  className="block text-sm font-medium text-base-content mb-2"
                >
                  Announcement Message <span className="text-error">*</span>
                </label>
                <textarea
                  id="announcement-message"
                  value={message}
                  onChange={onMessageChange}
                  disabled={isSubmitting}
                  placeholder="Enter your announcement message..."
                  className={`w-full px-4 py-3 rounded-lg bg-base-200 border ${
                    error ? 'border-error' : 'border-base-300'
                  } text-base-content placeholder:text-base-content/50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed resize-none`}
                  rows={6}
                  maxLength={maxLength}
                  autoFocus
                />

                {/* Character Count */}
                <div className="flex items-center justify-between mt-2">
                  <p className="text-xs text-base-content/60">
                    Minimum {minLength} characters required
                  </p>
                  <p className={`text-xs font-medium ${getCharacterCountColor()}`}>
                    {characterCount}/{maxLength}
                    {isOverLimit && ' (Over limit)'}
                    {isUnderLimit && ' (Too short)'}
                  </p>
                </div>
              </div>

              {/* Preview */}
              {message.trim() && isValid && (
                <div className="p-4 rounded-lg bg-base-200 border border-base-300">
                  <p className="text-xs font-medium text-base-content/60 mb-2">Preview:</p>
                  <div className="flex items-start gap-3">
                    <Megaphone className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <p className="text-sm text-base-content flex-1 whitespace-pre-wrap wrap-break-word">
                      {message}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end gap-3 p-6 border-t border-base-300 bg-base-200/50">
              <Button type="button" variant="ghost" onClick={onClose} disabled={isSubmitting}>
                Cancel
              </Button>
              <Button
                type="submit"
                variant="primary"
                loading={isSubmitting}
                disabled={isSubmitting || !isValid}
                iconLeft={<Megaphone className="w-4 h-4" />}
              >
                {isSubmitting ? 'Sending...' : 'Send Announcement'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
