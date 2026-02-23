'use client';

/**
 * Login Page
 * 
 * Handles user authentication with beautiful purple neon design
 * Includes Zod validation and full API integration
 */

import React from 'react';
import HeroSection from '@/components/HeroSection';
import { useRouter } from 'next/navigation';
import { useLogin } from '@/hooks';
import { LoginForm } from '@/components/auth/LoginForm';

export default function LoginPage() {
  const router = useRouter();
  const {
    formData,
    showPassword,
    errors,
    isLoading,
    isAuthenticated,
    handleChange,
    togglePassword,
    handleSubmit,
  } = useLogin();

  // Redirect to home if already authenticated
  React.useEffect(() => {
    if (isAuthenticated) {
      console.log('✅ Already authenticated - redirecting to home');
      router.push('/');
    }
  }, [isAuthenticated, router]);

  // Don't render login form if already authenticated
  if (isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 bg-base-200">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-base-content/60">Redirecting...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Left Side - Hero Section (70%) */}
      <HeroSection />

      {/* Right Side - Login Form (30%) */}
      <div className="w-full lg:w-[30%] flex items-center justify-center p-6 lg:p-8 bg-base-200 min-h-screen lg:min-h-0">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="text-center mb-8 lg:hidden">
            <h1 className="text-3xl font-bold text-primary">StackCircle</h1>
            <p className="text-base-content/70 mt-2">Welcome back!</p>
          </div>

          {/* Card content */}
          <div className="bg-base-100 shadow-xl p-6 lg:p-8 rounded-2xl border border-base-300">
            {/* Logo/Brand - Desktop */}
            <div className="text-center mb-6 hidden lg:block">
              <h2 className="text-2xl font-bold text-primary mb-2">Sign In</h2>
              <p className="text-sm text-base-content/70">
                Welcome back! Please sign in to continue.
              </p>
            </div>

            <LoginForm
              formData={formData}
              showPassword={showPassword}
              errors={errors}
              isLoading={isLoading}
              onSubmit={handleSubmit}
              onChange={handleChange}
              onTogglePassword={togglePassword}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
