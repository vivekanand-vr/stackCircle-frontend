/**
 * Forgot Password Page
 *
 * Handles password reset flow with beautiful purple neon design
 * Step 1: Enter email to receive reset code
 * Step 2: Enter code and new password to reset
 */

'use client';

import React from 'react';
import HeroBanner from '@/components/HeroBanner';
import { useRouter } from 'next/navigation';
import { useForgotPassword } from '@/hooks/authentication/useForgotPassword';
import { ForgotPasswordForm } from '@/components/auth/ForgotPasswordForm';
import { ResetPasswordForm } from '@/components/auth/ResetPasswordForm';
import LoadingSpinner from '@/components/LoadingSpinner';
import { useAuth } from '@/lib/context/AuthContext';

export default function ForgotPasswordPage() {
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const {
    // Step 1: Email
    email,
    isSubmittingEmail,
    emailError,
    handleEmailChange,
    handleEmailSubmit,

    // Step 2: Reset
    showResetForm,
    code,
    newPassword,
    confirmPassword,
    isResettingPassword,
    resetError,
    passwordStrength,
    handleCodeChange,
    handlePasswordChange,
    handleConfirmPasswordChange,
    handleResetSubmit,
    handleResendCode,

    // UI state
    showNewPassword,
    showConfirmPassword,
    toggleNewPassword,
    toggleConfirmPassword,
  } = useForgotPassword();

  // Redirect to feed if already authenticated
  React.useEffect(() => {
    if (isAuthenticated) {
      router.push('/feed');
    }
  }, [isAuthenticated, router]);

  // Don't render form if already authenticated
  if (isAuthenticated) {
    return <LoadingSpinner message="Redirecting..." />;
  }

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Left Side - Hero Section (70%) */}
      <HeroBanner />

      {/* Right Side - Forgot Password Form (40%) OTP Input taking extra space */}
      <div className="w-full lg:w-[40%] flex items-center justify-center p-6 lg:p-8 bg-base-200 min-h-screen lg:min-h-0">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="text-center mb-8 lg:hidden">
            <h1 className="text-3xl font-bold text-primary">StackCircle</h1>
            <p className="text-base-content/70 mt-2">Reset your password</p>
          </div>

          {/* Card content */}
          <div className="bg-base-100 shadow-xl p-6 lg:p-8 rounded-2xl border border-base-300">
            {/* Logo/Brand - Desktop */}
            <div className="text-center mb-6 hidden lg:block">
              <h2 className="text-2xl font-bold text-primary mb-2">
                {showResetForm ? 'Reset Password' : 'Forgot Password'}
              </h2>
              <p className="text-sm text-base-content/70">
                {showResetForm
                  ? 'Enter the code and your new password'
                  : 'Enter your email to receive a reset code'}
              </p>
            </div>

            {/* Step 1: Email Form */}
            {!showResetForm && (
              <ForgotPasswordForm
                email={email}
                error={emailError}
                isLoading={isSubmittingEmail}
                onChange={handleEmailChange}
                onSubmit={handleEmailSubmit}
              />
            )}

            {/* Step 2: Reset Form */}
            {showResetForm && (
              <ResetPasswordForm
                email={email}
                code={code}
                newPassword={newPassword}
                confirmPassword={confirmPassword}
                showNewPassword={showNewPassword}
                showConfirmPassword={showConfirmPassword}
                passwordStrength={passwordStrength}
                error={resetError}
                isLoading={isResettingPassword}
                isResending={isSubmittingEmail}
                onCodeChange={handleCodeChange}
                onPasswordChange={handlePasswordChange}
                onConfirmPasswordChange={handleConfirmPasswordChange}
                onSubmit={handleResetSubmit}
                onResend={handleResendCode}
                onToggleNewPassword={toggleNewPassword}
                onToggleConfirmPassword={toggleConfirmPassword}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
