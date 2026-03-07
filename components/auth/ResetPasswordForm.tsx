/**
 * ResetPasswordForm Component
 * Form for resetting password with OTP code
 */

'use client';

import { FormEvent, ChangeEvent } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { OTPInput } from '@/components/ui/OTPInput';
import { AlertCircle, Mail, RefreshCw, Lock, Eye, EyeOff } from 'lucide-react';
import { cn } from '@/lib/utils/helpers';

interface ResetPasswordFormProps {
  email: string;
  code: string;
  newPassword: string;
  confirmPassword: string;
  showNewPassword: boolean;
  showConfirmPassword: boolean;
  passwordStrength: 'weak' | 'medium' | 'strong' | null;
  error?: string;
  isLoading: boolean;
  isResending: boolean;
  onCodeChange: (code: string) => void;
  onPasswordChange: (e: ChangeEvent<HTMLInputElement>) => void;
  onConfirmPasswordChange: (e: ChangeEvent<HTMLInputElement>) => void;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
  onResend: () => void;
  onToggleNewPassword: () => void;
  onToggleConfirmPassword: () => void;
  onComplete?: (code: string) => void;
}

export function ResetPasswordForm({
  email,
  code,
  newPassword,
  confirmPassword,
  showNewPassword,
  showConfirmPassword,
  passwordStrength,
  error,
  isLoading,
  isResending,
  onCodeChange,
  onPasswordChange,
  onConfirmPasswordChange,
  onSubmit,
  onResend,
  onToggleNewPassword,
  onToggleConfirmPassword,
  onComplete,
}: ResetPasswordFormProps) {
  const getStrengthColor = () => {
    if (!passwordStrength) return '';
    switch (passwordStrength) {
      case 'weak':
        return 'text-error';
      case 'medium':
        return 'text-warning';
      case 'strong':
        return 'text-success';
    }
  };

  const getStrengthText = () => {
    if (!passwordStrength) return '';
    return passwordStrength.charAt(0).toUpperCase() + passwordStrength.slice(1);
  };

  return (
    <>
      {/* Info Message */}
      <div className="mb-6 p-4 rounded-lg bg-primary/10 border border-primary/20">
        <div className="flex items-start gap-3">
          <Mail className="w-5 h-5 text-primary shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm text-base-content">
              We've sent a 6-digit reset code to <span className="font-semibold">{email}</span>
            </p>
            <p className="text-xs text-base-content/70 mt-1">
              Please check your inbox and enter the code below along with your new password.
            </p>
          </div>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mb-4 p-3 rounded-lg bg-error/10 border border-error/20 text-error text-sm">
          <div className="flex items-start gap-2">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        </div>
      )}

      {/* Reset Password Form */}
      <form onSubmit={onSubmit} className="space-y-6">
        {/* OTP Input */}
        <div>
          <label className="block text-sm font-medium text-base-content mb-3 text-center">
            Enter Reset Code
          </label>
          <OTPInput
            length={6}
            value={code}
            onChange={onCodeChange}
            onComplete={onComplete}
            disabled={isLoading}
            error={!!error}
            autoFocus
          />
        </div>

        {/* New Password Input */}
        <div>
          <Input
            type={showNewPassword ? 'text' : 'password'}
            name="newPassword"
            label="New Password"
            placeholder="Enter new password"
            value={newPassword}
            onChange={onPasswordChange}
            leftIcon={<Lock className="w-5 h-5" />}
            rightIcon={
              <button
                type="button"
                onClick={onToggleNewPassword}
                className="cursor-pointer hover:text-primary transition-colors"
              >
                {showNewPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            }
            disabled={isLoading}
            fullWidth
          />
          {passwordStrength && (
            <p className={cn('mt-1.5 text-sm', getStrengthColor())}>
              Password strength: {getStrengthText()}
            </p>
          )}
        </div>

        {/* Confirm Password Input */}
        <Input
          type={showConfirmPassword ? 'text' : 'password'}
          name="confirmPassword"
          label="Confirm New Password"
          placeholder="Confirm new password"
          value={confirmPassword}
          onChange={onConfirmPasswordChange}
          leftIcon={<Lock className="w-5 h-5" />}
          rightIcon={
            <button
              type="button"
              onClick={onToggleConfirmPassword}
              className="cursor-pointer hover:text-primary transition-colors"
            >
              {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          }
          disabled={isLoading}
          fullWidth
        />

        {/* Submit Button */}
        <Button
          type="submit"
          variant="primary"
          loading={isLoading}
          disabled={isLoading || code.length !== 6 || !newPassword || !confirmPassword}
          fullWidth
        >
          Reset Password
        </Button>
      </form>

      {/* Resend Code */}
      <div className="text-center mt-6">
        <p className="text-sm text-base-content/70 mb-2">Didn't receive the code?</p>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={onResend}
          disabled={isResending || isLoading}
          iconLeft={<RefreshCw className={cn('w-4 h-4', isResending && 'animate-spin')} />}
        >
          {isResending ? 'Sending...' : 'Resend Code'}
        </Button>
      </div>

      {/* Help Text */}
      <div className="mt-6 p-3 rounded-lg bg-base-200 border border-base-300">
        <p className="text-xs text-base-content/60 text-center">
          The code will expire in 15 minutes. If you don't see the email, check your spam folder.
        </p>
      </div>
    </>
  );
}
