/**
 * Zod Validation Schemas
 * 
 * This file contains all form validation schemas using Zod.
 * These schemas provide type-safe validation with helpful error messages.
 */

import { z } from 'zod';
import { VALIDATION } from '@/config/env';

/**
 * Email validation schema
 */
export const emailSchema = z
  .string()
  .min(1, 'Email is required')
  .email('Please enter a valid email address')
  .toLowerCase()
  .trim();

/**
 * Username validation schema
 * - Must be 3-30 characters
 * - Only alphanumeric characters, underscores, and hyphens
 * - Cannot start or end with underscore or hyphen
 */
export const usernameSchema = z
  .string()
  .min(
    VALIDATION.USERNAME.MIN_LENGTH,
    `Username must be at least ${VALIDATION.USERNAME.MIN_LENGTH} characters`
  )
  .max(
    VALIDATION.USERNAME.MAX_LENGTH,
    `Username must be at most ${VALIDATION.USERNAME.MAX_LENGTH} characters`
  )
  .regex(
    VALIDATION.USERNAME.PATTERN_STRICT,
    'Username must contain only letters, numbers, underscores, or hyphens, and cannot start or end with special characters'
  )
  .toLowerCase()
  .trim();

/**
 * Password validation schema
 * - Minimum 8 characters
 * - At least one uppercase letter
 * - At least one lowercase letter
 * - At least one number
 * - At least one special character
 */
export const passwordSchema = z
  .string()
  .min(
    VALIDATION.PASSWORD.MIN_LENGTH,
    `Password must be at least ${VALIDATION.PASSWORD.MIN_LENGTH} characters`
  )
  .max(
    VALIDATION.PASSWORD.MAX_LENGTH,
    `Password must be at most ${VALIDATION.PASSWORD.MAX_LENGTH} characters`
  )
  .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
  .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
  .regex(/[0-9]/, 'Password must contain at least one number')
  .regex(/[^A-Za-z0-9]/, 'Password must contain at least one special character');

/**
 * Full name validation schema
 */
export const fullNameSchema = z
  .string()
  .min(
    VALIDATION.FULL_NAME.MIN_LENGTH,
    `Full name must be at least ${VALIDATION.FULL_NAME.MIN_LENGTH} characters`
  )
  .max(
    VALIDATION.FULL_NAME.MAX_LENGTH,
    `Full name must be at most ${VALIDATION.FULL_NAME.MAX_LENGTH} characters`
  )
  .regex(
    VALIDATION.FULL_NAME.PATTERN,
    'Full name can only contain letters, spaces, hyphens, and apostrophes'
  )
  .trim();

/**
 * Login form validation schema
 */
export const loginSchema = z.object({
  identifier: z
    .string()
    .min(1, 'Email or username is required')
    .trim()
    .toLowerCase(),
  password: z.string().min(1, 'Password is required'),
  rememberMe: z.boolean().optional().default(false),
});

/**
 * Register form validation schema
 */
export const registerSchema = z
  .object({
    username: usernameSchema,
    email: emailSchema,
    fullName: fullNameSchema,
    password: passwordSchema,
    confirmPassword: z.string().min(1, 'Please confirm your password'),
    acceptTerms: z
      .boolean()
      .refine((val) => val === true, {
        message: 'You must accept the terms and conditions',
      }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'], // This will attach the error to confirmPassword field
  });

/**
 * Forgot password form validation schema
 */
export const forgotPasswordSchema = z.object({
  email: emailSchema,
});

/**
 * Reset password form validation schema
 */
export const resetPasswordSchema = z
  .object({
    password: passwordSchema,
    confirmPassword: z.string().min(1, 'Please confirm your password'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

/**
 * Type exports for use in components
 */
export type LoginFormData = z.infer<typeof loginSchema>;
export type RegisterFormData = z.infer<typeof registerSchema>;
export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;
