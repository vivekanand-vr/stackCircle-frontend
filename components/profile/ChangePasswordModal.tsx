'use client';

import { X, Lock, KeyRound, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { usePasswordChange } from '@/hooks';
import { VALIDATION } from '@/config/env';

interface ChangePasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: { currentPassword: string; newPassword: string }) => Promise<void>;
  isSubmitting?: boolean;
}

export default function ChangePasswordModal({
  isOpen,
  onClose,
  onSubmit,
  isSubmitting = false,
}: ChangePasswordModalProps) {
  const {
    formData,
    errors,
    showCurrent,
    showNew,
    showConfirm,
    toggleShowCurrent,
    toggleShowNew,
    toggleShowConfirm,
    handleChange,
    handleSubmit,
  } = usePasswordChange({ isOpen, onSubmit, isSubmitting });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <div className="bg-base-100 rounded-xl shadow-xl max-w-sm w-full border border-base-300">
        <div className="flex items-center justify-between p-5 border-b border-base-300">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-semibold text-base-content">Update Password</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-base-200 rounded-lg transition-colors"
            aria-label="Close"
            disabled={isSubmitting}
          >
            <X className="w-5 h-5 text-base-content/60" />
          </button>
        </div>

        {errors.general && (
          <div className="mx-5 mt-4 rounded-lg border border-error/30 bg-error/10 text-error text-sm p-3">
            {errors.general}
          </div>
        )}

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <Input
            type={showCurrent ? 'text' : 'password'}
            label="Current Password"
            value={formData.currentPassword}
            onChange={(e) => handleChange('currentPassword', e.target.value)}
            error={errors.currentPassword}
            leftIcon={<Lock className="w-4 h-4" />}
            rightIcon={
              <button
                type="button"
                onClick={toggleShowCurrent}
                className="focus:outline-none hover:text-primary transition-colors"
                aria-label={showCurrent ? 'Hide current password' : 'Show current password'}
                disabled={isSubmitting}
              >
                {showCurrent ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            }
            disabled={isSubmitting}
            fullWidth
          />

          <Input
            type={showNew ? 'text' : 'password'}
            label="New Password"
            value={formData.newPassword}
            onChange={(e) => handleChange('newPassword', e.target.value)}
            error={errors.newPassword}
            helperText={`Minimum ${VALIDATION.PASSWORD.MIN_LENGTH} characters`}
            leftIcon={<KeyRound className="w-4 h-4" />}
            rightIcon={
              <button
                type="button"
                onClick={toggleShowNew}
                className="focus:outline-none hover:text-primary transition-colors"
                aria-label={showNew ? 'Hide new password' : 'Show new password'}
                disabled={isSubmitting}
              >
                {showNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            }
            disabled={isSubmitting}
            fullWidth
          />

          <Input
            type={showConfirm ? 'text' : 'password'}
            label="Confirm New Password"
            value={formData.confirmPassword}
            onChange={(e) => handleChange('confirmPassword', e.target.value)}
            error={errors.confirmPassword}
            leftIcon={<Lock className="w-4 h-4" />}
            rightIcon={
              <button
                type="button"
                onClick={toggleShowConfirm}
                className="focus:outline-none hover:text-primary transition-colors"
                aria-label={showConfirm ? 'Hide confirm password' : 'Show confirm password'}
                disabled={isSubmitting}
              >
                {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            }
            disabled={isSubmitting}
            fullWidth
          />

          <div className="flex items-center justify-end gap-3 pt-2">
            <Button variant="ghost" type="button" onClick={onClose} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" loading={isSubmitting} disabled={isSubmitting}>
              Save Password
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
