/**
 * useVerifyEmail Hook
 * Custom hook to manage email verification logic
 */

import { useState, useEffect, FormEvent } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { AuthService } from '@/lib/api/services/auth.service';
import { useAuth } from '@/lib/context/AuthContext';
import { toast } from '@/lib/utils/toast';

export function useVerifyEmail() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { updateUser, isAuthenticated } = useAuth();

  // Get email from URL params
  const emailFromParams = searchParams.get('email') || '';

  const [email, setEmail] = useState(emailFromParams);
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      router.push('/feed');
    }
  }, [isAuthenticated, router]);

  // Redirect to register if no email provided
  useEffect(() => {
    if (!emailFromParams) {
      toast.error('Email required', 'Please register or login to continue.');
      router.push('/register');
    }
  }, [emailFromParams, router]);

  // Handle code change
  const handleCodeChange = (newCode: string) => {
    setCode(newCode);
    // Clear error when user starts typing
    if (error) {
      setError('');
    }
  };

  // Auto-verify when code is complete
  const handleCodeComplete = async (completeCode: string) => {
    if (completeCode.length === 6) {
      await handleVerify(completeCode);
    }
  };

  // Handle verification
  const handleVerify = async (verificationCode?: string) => {
    const codeToVerify = verificationCode || code;

    if (codeToVerify.length !== 6) {
      setError('Please enter a 6-digit verification code.');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      // Call verify email API
      const user = await AuthService.verifyEmail(email, codeToVerify);

      // Update auth context
      if (updateUser) {
        updateUser(user);
      }

      // Show success message
      toast.success(
        'Email verified! 🎉',
        'Your account has been verified successfully. Welcome to StackCircle!'
      );

      // Redirect to feed
      router.push('/feed');
    } catch (err: any) {
      const errorMessage = err.message || 'Verification failed. Please try again.';
      setError(errorMessage);
      toast.error('Verification failed', errorMessage);
      setCode(''); // Clear code on error
    } finally {
      setIsLoading(false);
    }
  };

  // Handle form submit
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await handleVerify();
  };

  // Handle resend code
  const handleResend = async () => {
    if (!email) {
      toast.error('Error', 'Email address is missing.');
      return;
    }

    setIsResending(true);
    setError('');

    try {
      await AuthService.resendVerification(email);

      toast.success('Code sent! 📧', 'A new verification code has been sent to your email.');

      setCode(''); // Clear current code
    } catch (err: any) {
      const errorMessage = err.message || 'Failed to resend code. Please try again.';
      toast.error('Resend failed', errorMessage);
    } finally {
      setIsResending(false);
    }
  };

  return {
    email,
    code,
    error,
    isLoading,
    isResending,
    handleCodeChange,
    handleCodeComplete,
    handleSubmit,
    handleResend,
  };
}
