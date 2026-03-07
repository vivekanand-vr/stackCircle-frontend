/**
 * Verify Email Page
 * Email verification page with OTP input
 * Route: /verify-email?email=user@example.com
 */

'use client';

import { Suspense } from 'react';
import Link from 'next/link';
import { VerifyEmailForm } from '@/components/auth/VerifyEmailForm';
import { useVerifyEmail } from '@/hooks/authentication/useVerifyEmail';
import { Mail, ArrowLeft } from 'lucide-react';
import LoadingSpinner from '@/components/LoadingSpinner';

function VerifyEmailContent() {
  const {
    email,
    code,
    error,
    isLoading,
    isResending,
    handleCodeChange,
    handleCodeComplete,
    handleSubmit,
    handleResend,
  } = useVerifyEmail();

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-primary/5 via-base-100 to-secondary/5 px-4 py-8">
      <div className="w-full max-w-md">
        {/* Back to Login Link */}
        <Link
          href="/login"
          className="inline-flex items-center gap-2 text-sm text-base-content/70 hover:text-primary transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Login
        </Link>

        {/* Card */}
        <div className="card bg-base-100 shadow-2xl border border-base-300 rounded-2xl">
          <div className="card-body p-6 sm:p-8">
            {/* Header */}
            <div className="text-center mb-6">
              {/* Icon */}
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <Mail className="w-8 h-8 text-primary" />
              </div>

              {/* Title */}
              <h1 className="text-2xl sm:text-3xl font-bold text-base-content mb-2">
                Verify Your Email
              </h1>
              <p className="text-sm text-base-content/70">
                Almost there! Just enter the verification code.
              </p>
            </div>

            {/* Form */}
            <VerifyEmailForm
              email={email}
              code={code}
              error={error}
              isLoading={isLoading}
              isResending={isResending}
              onCodeChange={handleCodeChange}
              onSubmit={handleSubmit}
              onResend={handleResend}
              onComplete={handleCodeComplete}
            />
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-base-content/60 mt-6">
          Already verified?{' '}
          <Link href="/login" className="link link-primary hover:text-primary/80">
            Sign in here
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <LoadingSpinner message="Loading verification page..." />
        </div>
      }
    >
      <VerifyEmailContent />
    </Suspense>
  );
}
