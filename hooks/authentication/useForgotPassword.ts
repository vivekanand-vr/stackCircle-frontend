/**
 * useForgotPassword Hook
 * Manages forgot password and reset password flow
 */

import { useState, FormEvent, ChangeEvent } from 'react';
import { useRouter } from 'next/navigation';
import { AuthService } from '@/lib/api/services/auth.service';
import { toast } from '@/lib/utils/toast';
import { useAuth } from '@/lib/context/AuthContext';

interface UseForgotPasswordReturn {
  // Step 1: Email submission
  email: string;
  isSubmittingEmail: boolean;
  emailError: string;
  handleEmailChange: (e: ChangeEvent<HTMLInputElement>) => void;
  handleEmailSubmit: (e: FormEvent<HTMLFormElement>) => void;

  // Step 2: Code and password reset
  showResetForm: boolean;
  code: string;
  newPassword: string;
  confirmPassword: string;
  isResettingPassword: boolean;
  resetError: string;
  passwordStrength: 'weak' | 'medium' | 'strong' | null;
  handleCodeChange: (code: string) => void;
  handlePasswordChange: (e: ChangeEvent<HTMLInputElement>) => void;
  handleConfirmPasswordChange: (e: ChangeEvent<HTMLInputElement>) => void;
  handleResetSubmit: (e: FormEvent<HTMLFormElement>) => void;
  handleResendCode: () => void;

  // UI state
  showNewPassword: boolean;
  showConfirmPassword: boolean;
  toggleNewPassword: () => void;
  toggleConfirmPassword: () => void;
}

export function useForgotPassword(): UseForgotPasswordReturn {
  const router = useRouter();
  const { updateUser } = useAuth();

  // Step 1: Email submission
  const [email, setEmail] = useState('');
  const [isSubmittingEmail, setIsSubmittingEmail] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [showResetForm, setShowResetForm] = useState(false);

  // Step 2: Reset password
  const [code, setCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isResettingPassword, setIsResettingPassword] = useState(false);
  const [resetError, setResetError] = useState('');
  const [passwordStrength, setPasswordStrength] = useState<'weak' | 'medium' | 'strong' | null>(
    null
  );

  // UI state
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Password strength checker
  const checkPasswordStrength = (password: string): 'weak' | 'medium' | 'strong' => {
    if (password.length < 6) return 'weak';

    const hasUpper = /[A-Z]/.test(password);
    const hasLower = /[a-z]/.test(password);
    const hasNumber = /\d/.test(password);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);

    const strengthScore = [hasUpper, hasLower, hasNumber, hasSpecial].filter(Boolean).length;

    if (strengthScore >= 3 && password.length >= 8) return 'strong';
    if (strengthScore >= 2 && password.length >= 6) return 'medium';
    return 'weak';
  };

  // Validate email format
  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Handle email input change
  const handleEmailChange = (e: ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    if (emailError) setEmailError('');
  };

  // Handle email submission (Step 1)
  const handleEmailSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setEmailError('');

    // Validate email
    if (!email.trim()) {
      setEmailError('Email is required');
      return;
    }

    if (!validateEmail(email)) {
      setEmailError('Please enter a valid email address');
      return;
    }

    setIsSubmittingEmail(true);

    try {
      await AuthService.forgotPassword({ email });

      toast.success('Reset code sent! Check your email.');
      setShowResetForm(true);
    } catch (error: any) {
      const errorMessage = error.message || 'Failed to send reset code';

      // Handle specific error cases
      if (errorMessage.includes('verify your email')) {
        setEmailError('Please verify your email address first');
      } else {
        // For security, show generic message even if email not found
        toast.success('If an account with that email exists, a password reset code has been sent.');
        setShowResetForm(true);
      }
    } finally {
      setIsSubmittingEmail(false);
    }
  };

  // Handle code change
  const handleCodeChange = (newCode: string) => {
    setCode(newCode);
    if (resetError) setResetError('');
  };

  // Handle password change
  const handlePasswordChange = (e: ChangeEvent<HTMLInputElement>) => {
    const newPass = e.target.value;
    setNewPassword(newPass);
    setPasswordStrength(newPass ? checkPasswordStrength(newPass) : null);
    if (resetError) setResetError('');
  };

  // Handle confirm password change
  const handleConfirmPasswordChange = (e: ChangeEvent<HTMLInputElement>) => {
    setConfirmPassword(e.target.value);
    if (resetError) setResetError('');
  };

  // Handle reset password submission (Step 2)
  const handleResetSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setResetError('');

    // Validate code
    if (code.length !== 6) {
      setResetError('Please enter the 6-digit code');
      return;
    }

    // Validate password
    if (!newPassword.trim()) {
      setResetError('New password is required');
      return;
    }

    if (newPassword.length < 6) {
      setResetError('Password must be at least 6 characters');
      return;
    }

    // Validate password confirmation
    if (newPassword !== confirmPassword) {
      setResetError('Passwords do not match');
      return;
    }

    setIsResettingPassword(true);

    try {
      const user = await AuthService.resetPassword({
        email,
        code,
        newPassword,
      });

      // Update auth context with logged-in user
      if (updateUser) {
        updateUser(user);
      }

      toast.success('Password reset successfully! You are now logged in.');

      // Redirect to feed
      router.push('/feed');
    } catch (error: any) {
      const errorMessage = error.message || 'Failed to reset password';

      // Handle specific error cases
      if (errorMessage.includes('expired')) {
        setResetError('Reset code has expired. Please request a new one.');
      } else if (errorMessage.includes('Invalid reset code')) {
        setResetError('Invalid reset code. Please try again.');
      } else if (errorMessage.includes('same password')) {
        setResetError('New password must be different from your previous password');
      } else if (
        errorMessage.includes('uppercase') ||
        errorMessage.includes('lowercase') ||
        errorMessage.includes('number')
      ) {
        setResetError(errorMessage);
      } else {
        setResetError(errorMessage);
      }
    } finally {
      setIsResettingPassword(false);
    }
  };

  // Handle resend code
  const handleResendCode = async () => {
    setIsSubmittingEmail(true);
    setResetError('');

    try {
      await AuthService.forgotPassword({ email });
      toast.success('New code sent! Check your email.');
    } catch (error: any) {
      toast.error('Failed to resend code');
    } finally {
      setIsSubmittingEmail(false);
    }
  };

  // Toggle password visibility
  const toggleNewPassword = () => setShowNewPassword((prev) => !prev);
  const toggleConfirmPassword = () => setShowConfirmPassword((prev) => !prev);

  return {
    // Step 1
    email,
    isSubmittingEmail,
    emailError,
    handleEmailChange,
    handleEmailSubmit,

    // Step 2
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
  };
}
