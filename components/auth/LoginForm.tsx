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

      {/* Divider */}
      {/* <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-base-300"></div>
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-2 bg-base-100 text-base-content/60">Or continue with</span>
        </div>
      </div> */}

      {/* OAuth Buttons */}
      {/* <div className="grid grid-cols-2 gap-3">
        <Button variant="outline" size="md" type="button">
          <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12.545 10.239v3.821h5.445c-.712 2.315-2.647 3.972-5.445 3.972a6.033 6.033 0 110-12.064c1.498 0 2.866.549 3.921 1.453l2.814-2.814A9.969 9.969 0 0012.545 2C7.021 2 2.543 6.477 2.543 12s4.478 10 10.002 10c8.396 0 10.249-7.85 9.426-11.748l-9.426-.013z" />
          </svg>
          Google
        </Button>
        <Button variant="outline" size="md" type="button">
          <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
          </svg>
          GitHub
        </Button>
      </div> */}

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
