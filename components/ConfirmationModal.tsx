/**
 * ConfirmationModal Component
 * A reusable modal for confirming dangerous actions like delete, archive, report, etc.
 */

'use client';

import { ReactNode } from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/Button';

type ConfirmationVariant = 'danger' | 'warning' | 'info' | 'success';

interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void | Promise<void>;
  title: string;
  description: string;
  confirmText?: string;
  cancelText?: string;
  variant?: ConfirmationVariant;
  icon?: ReactNode;
  isLoading?: boolean;
}

export function ConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  variant = 'danger',
  icon,
  isLoading = false,
}: ConfirmationModalProps) {
  if (!isOpen) return null;

  const getVariantStyles = () => {
    switch (variant) {
      case 'danger':
        return {
          buttonVariant: 'danger' as const,
        };
      case 'warning':
        return {
          buttonVariant: 'primary' as const,
        };
      case 'info':
        return {
          buttonVariant: 'primary' as const,
        };
      case 'success':
        return {
          buttonVariant: 'success' as const,
        };
      default:
        return {
          buttonVariant: 'danger' as const,
        };
    }
  };

  const styles = getVariantStyles();

  const handleConfirm = async () => {
    try {
      await onConfirm();
      onClose();
    } catch (error) {
      console.error('Confirmation action failed:', error);
    }
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-50 animate-in fade-in duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <div
          className="relative bg-base-100 rounded-xl shadow-2xl border border-base-300 max-w-md w-full pointer-events-auto animate-in zoom-in-95 fade-in duration-200"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          aria-describedby="modal-description"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-base-content/60 hover:text-base-content transition-colors p-1 rounded-lg hover:bg-base-200"
            aria-label="Close modal"
            disabled={isLoading}
          >
            <X className="w-5 h-5" />
          </button>

          {/* Content */}
          <div className="p-6">
            {/* Title */}
            <h2 id="modal-title" className="text-xl font-semibold text-base-content mb-2">
              {title}
            </h2>

            {/* Description */}
            <p id="modal-description" className="text-base-content/70 text-sm mb-6">
              {description}
            </p>

            {/* Actions */}
            <div className="flex gap-3 justify-end">
              <Button
                onClick={onClose}
                variant="ghost"
                size="md"
                disabled={isLoading}
                className="min-w-20"
              >
                {cancelText}
              </Button>
              <Button
                onClick={handleConfirm}
                variant={styles.buttonVariant}
                size="md"
                disabled={isLoading}
                className="min-w-25"
                iconLeft={icon}
              >
                {isLoading ? 'Processing...' : confirmText}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
