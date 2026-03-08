/**
 * VerifyEmailForm Component
 * Form for email verification with OTP input
 */

'use client';

import { FormEvent } from 'react';
import { Button } from '@/components/ui/Button';
import { OTPInput } from '@/components/ui/OTPInput';
import { AlertCircle, Mail, RefreshCw } from 'lucide-react';

interface VerifyEmailFormProps {
  email: string;
  code: string;
  error?: string;
  isLoading: boolean;
  isResending: boolean;
  onCodeChange: (code: string) => void;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
  onResend: () => void;
  onComplete?: (code: string) => void;
}

export function VerifyEmailForm({
  email,
  code,
  error,
  isLoading,
  isResending,
  onCodeChange,
  onSubmit,
  onResend,
  onComplete,
}: VerifyEmailFormProps) {
  return (
    <>
      {/* Info Message */}
      <div className="mb-6 p-4 rounded-lg bg-primary/10 border border-primary/20">
        <div className="flex items-start gap-3">
          <Mail className="w-5 h-5 text-primary shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm text-base-content">
              We've sent a 6-digit verification code to{' '}
              <span className="font-semibold">{email}</span>
            </p>
            <p className="text-xs text-base-content/70 mt-1">
              Please check your inbox and enter the code below.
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

      {/* Verification Form */}
      <form onSubmit={onSubmit} className="space-y-6">
        {/* OTP Input */}
        <div>
          <label className="block text-sm font-medium text-base-content mb-3 text-center">
            Enter Verification Code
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

        {/* Submit Button */}
        <div className="w-full flex justify-center">
          <Button
            type="submit"
            variant="primary"
            loading={isLoading}
            disabled={isLoading || code.length !== 6}
          >
            {isLoading ? 'Verifying...' : 'Verify Email'}
          </Button>
        </div>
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

// Import cn helper
import { cn } from '@/lib/utils/helpers';
