/**
 * ForgotPasswordForm Component
 * Form for requesting password reset code
 */

'use client';

import { FormEvent, ChangeEvent } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { AlertCircle, Mail, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

interface ForgotPasswordFormProps {
  email: string;
  error?: string;
  isLoading: boolean;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
}

export function ForgotPasswordForm({
  email,
  error,
  isLoading,
  onChange,
  onSubmit,
}: ForgotPasswordFormProps) {
  return (
    <>
      {/* Info Message */}
      <div className="mb-6 p-4 rounded-lg bg-primary/10 border border-primary/20">
        <div className="flex items-start gap-3">
          <Mail className="w-5 h-5 text-primary shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm text-base-content">
              Enter your email address and we'll send you a code to reset your password.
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

      {/* Forgot Password Form */}
      <form onSubmit={onSubmit} className="space-y-6">
        {/* Email Input */}
        <Input
          type="email"
          name="email"
          label="Email Address"
          placeholder="Enter your email"
          value={email}
          onChange={onChange}
          leftIcon={<Mail className="w-5 h-5" />}
          error={error}
          disabled={isLoading}
          fullWidth
          autoFocus
        />

        {/* Submit Button */}
        <Button type="submit" variant="primary" loading={isLoading} disabled={isLoading} fullWidth>
          {isLoading ? 'Sending Reset Code...' : 'Send Reset Code'}
        </Button>
      </form>

      {/* Back to Login */}
      <div className="mt-6 text-center">
        <Link
          href="/login"
          className="inline-flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Login
        </Link>
      </div>
    </>
  );
}
