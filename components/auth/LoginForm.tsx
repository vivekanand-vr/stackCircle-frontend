import Link from 'next/link';
import { FormEvent, ChangeEvent } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { AlertCircle, User, Lock, Eye, EyeOff, Mail, Loader2 } from 'lucide-react';
import { LoadingVerification } from '../LoadingVerification';

interface LoginFormData {
  identifier: string;
  password: string;
  rememberMe: boolean;
}

interface LoginErrors {
  identifier?: string;
  password?: string;
  general?: string;
}

interface LoginFormProps {
  formData: LoginFormData;
  showPassword: boolean;
  errors: LoginErrors;
  isLoading: boolean;
  isResendingVerification?: boolean;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  onTogglePassword: () => void;
}

export function LoginForm({
  formData,
  showPassword,
  errors,
  isLoading,
  isResendingVerification = false,
  onSubmit,
  onChange,
  onTogglePassword,
}: LoginFormProps) {
  return (
    <>
      {/* Resending Verification Overlay */}
      {isResendingVerification && <LoadingVerification />}

      {/* Error Message */}
      {errors.general && (
        <div className="mb-4 p-3 rounded-lg bg-error/10 border border-error/20 text-error text-sm">
          <div className="flex items-start gap-2">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <span>{errors.general}</span>
          </div>
        </div>
      )}

      {/* Login Form */}
      <form onSubmit={onSubmit} className="space-y-4">
        {/* Email/Username Input */}
        <Input
          name="identifier"
          type="text"
          label="Email or Username"
          placeholder="Enter your email or username"
          value={formData.identifier}
          onChange={onChange}
          error={errors.identifier}
          disabled={isLoading}
          fullWidth
          leftIcon={<User className="w-5 h-5" />}
        />

        {/* Password Input */}
        <Input
          name="password"
          type={showPassword ? 'text' : 'password'}
          label="Password"
          placeholder="Enter your password"
          value={formData.password}
          onChange={onChange}
          error={errors.password}
          disabled={isLoading}
          fullWidth
          leftIcon={<Lock className="w-5 h-5" />}
          rightIcon={
            <button
              type="button"
              onClick={onTogglePassword}
              className="focus:outline-none hover:text-primary transition-colors flex items-center justify-center"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          }
        />

        {/* Remember Me & Forgot Password */}
        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              name="rememberMe"
              checked={formData.rememberMe}
              onChange={onChange}
              disabled={isLoading}
              className="checkbox checkbox-primary checkbox-sm"
            />
            <span className="text-base-content/70">Remember me</span>
          </label>

          <Link
            href="/forgot-password"
            className="link link-primary font-medium hover:text-primary/80"
          >
            Forgot password?
          </Link>
        </div>

        {/* Submit Button */}
        <div className="w-full flex justify-center">
          <Button
            type="submit"
            variant="primary"
            fullWidth
            loading={isLoading}
            disabled={isLoading}
          >
            {isLoading ? 'Logging in...' : 'Login'}
          </Button>
        </div>
      </form>

      {/* Sign Up Link */}
      <p className="text-center text-sm text-base-content/70 mt-6">
        Don't have an account?{' '}
        <Link href="/register" className="link link-primary font-semibold hover:text-primary/80">
          Sign up
        </Link>
      </p>
    </>
  );
}
