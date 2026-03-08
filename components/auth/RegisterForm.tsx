import Link from 'next/link';
import { FormEvent, ChangeEvent } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { AlertCircle, User, FolderOpen, Mail, Lock, Eye, EyeOff, CheckCircle2 } from 'lucide-react';

interface RegisterFormData {
  fullName: string;
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
  acceptTerms: boolean;
}

interface RegisterErrors {
  fullName?: string;
  username?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  acceptTerms?: string;
  general?: string;
}

interface RegisterFormProps {
  formData: RegisterFormData;
  showPassword: boolean;
  showConfirmPassword: boolean;
  errors: RegisterErrors;
  isLoading: boolean;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  onTogglePassword: () => void;
  onToggleConfirmPassword: () => void;
}

export function RegisterForm({
  formData,
  showPassword,
  showConfirmPassword,
  errors,
  isLoading,
  onSubmit,
  onChange,
  onTogglePassword,
  onToggleConfirmPassword,
}: RegisterFormProps) {
  return (
    <>
      {/* Error Message */}
      {errors.general && (
        <div className="mb-4 p-3 rounded-lg bg-error/10 border border-error/20 text-error text-sm">
          <div className="flex items-start gap-2">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <span>{errors.general}</span>
          </div>
        </div>
      )}

      {/* Register Form */}
      <form onSubmit={onSubmit} className="space-y-3.5">
        {/* Full Name Input */}
        <Input
          name="fullName"
          type="text"
          label="Full Name"
          placeholder="John Doe"
          value={formData.fullName}
          onChange={onChange}
          error={errors.fullName}
          disabled={isLoading}
          fullWidth
          leftIcon={<User className="w-5 h-5" />}
        />

        {/* Username Input */}
        <Input
          name="username"
          type="text"
          label="Username"
          placeholder="johndoe"
          value={formData.username}
          onChange={onChange}
          error={errors.username}
          disabled={isLoading}
          fullWidth
          helperText="3-20 characters"
          leftIcon={<FolderOpen className="w-5 h-5" />}
        />

        {/* Email Input */}
        <Input
          name="email"
          type="email"
          label="Email Address"
          placeholder="john@example.com"
          value={formData.email}
          onChange={onChange}
          error={errors.email}
          disabled={isLoading}
          fullWidth
          leftIcon={<Mail className="w-5 h-5" />}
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
          helperText="Min 8 chars with uppercase, number & special char"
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

        {/* Confirm Password Input */}
        <Input
          name="confirmPassword"
          type={showConfirmPassword ? 'text' : 'password'}
          label="Confirm Password"
          placeholder="Re-enter your password"
          value={formData.confirmPassword}
          onChange={onChange}
          error={errors.confirmPassword}
          disabled={isLoading}
          fullWidth
          leftIcon={<CheckCircle2 className="w-5 h-5" />}
          rightIcon={
            <button
              type="button"
              onClick={onToggleConfirmPassword}
              className="focus:outline-none hover:text-primary transition-colors flex items-center justify-center"
              aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
            >
              {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          }
        />

        {/* Terms & Conditions */}
        <div className="flex items-start gap-2 pt-2">
          <input
            type="checkbox"
            name="acceptTerms"
            checked={formData.acceptTerms}
            onChange={onChange}
            disabled={isLoading}
            className="checkbox checkbox-primary checkbox-sm mt-0.5"
          />
          <label className="text-xs text-base-content/70 cursor-pointer">
            I agree to the{' '}
            <Link href="/terms" className="link link-primary font-medium" target="_blank">
              Terms of Service
            </Link>{' '}
            and{' '}
            <Link href="/privacy" className="link link-primary font-medium" target="_blank">
              Privacy Policy
            </Link>
          </label>
        </div>
        {errors.acceptTerms && (
          <p className="text-xs text-error flex items-center gap-1 -mt-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            {errors.acceptTerms}
          </p>
        )}

        {/* Submit Button */}
        <div className="w-full flex justify-center">
          <Button
            type="submit"
            variant="primary"
            fullWidth
            loading={isLoading}
            disabled={isLoading}
          >
            {isLoading ? 'Creating Account...' : 'Register'}
          </Button>
        </div>
      </form>
      {/* Sign In Link */}
      <p className="text-center text-sm text-base-content/70 mt-5">
        Already have an account?{' '}
        <Link href="/login" className="link link-primary font-semibold hover:text-primary/80">
          Sign in
        </Link>
      </p>
    </>
  );
}
