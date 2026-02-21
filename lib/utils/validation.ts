/**
 * Validation Utilities
 * 
 * Functions for validating user inputs
 */

import { VALIDATION } from '@/config/env';

export interface ValidationResult {
  isValid: boolean;
  error?: string;
}

/**
 * Validate email format
 */
export function validateEmail(email: string): ValidationResult {
  if (!email) {
    return { isValid: false, error: 'Email is required' };
  }

  if (!VALIDATION.EMAIL.PATTERN.test(email)) {
    return { isValid: false, error: 'Invalid email format' };
  }

  return { isValid: true };
}

/**
 * Validate username
 */
export function validateUsername(username: string): ValidationResult {
  if (!username) {
    return { isValid: false, error: 'Username is required' };
  }

  if (username.length < VALIDATION.USERNAME.MIN_LENGTH) {
    return {
      isValid: false,
      error: `Username must be at least ${VALIDATION.USERNAME.MIN_LENGTH} characters`,
    };
  }

  if (username.length > VALIDATION.USERNAME.MAX_LENGTH) {
    return {
      isValid: false,
      error: `Username must be at most ${VALIDATION.USERNAME.MAX_LENGTH} characters`,
    };
  }

  if (!VALIDATION.USERNAME.PATTERN.test(username)) {
    return {
      isValid: false,
      error: 'Username can only contain letters, numbers, underscores, and hyphens',
    };
  }

  return { isValid: true };
}

/**
 * Validate password strength
 */
export function validatePassword(password: string): ValidationResult {
  if (!password) {
    return { isValid: false, error: 'Password is required' };
  }

  if (password.length < VALIDATION.PASSWORD.MIN_LENGTH) {
    return {
      isValid: false,
      error: `Password must be at least ${VALIDATION.PASSWORD.MIN_LENGTH} characters`,
    };
  }

  if (password.length > VALIDATION.PASSWORD.MAX_LENGTH) {
    return {
      isValid: false,
      error: `Password must be at most ${VALIDATION.PASSWORD.MAX_LENGTH} characters`,
    };
  }

  if (!VALIDATION.PASSWORD.PATTERN.test(password)) {
    return {
      isValid: false,
      error: 'Password must contain uppercase, lowercase, number, and special character',
    };
  }

  return { isValid: true };
}

/**
 * Validate password confirmation
 */
export function validatePasswordConfirmation(
  password: string,
  confirmPassword: string
): ValidationResult {
  if (!confirmPassword) {
    return { isValid: false, error: 'Please confirm your password' };
  }

  if (password !== confirmPassword) {
    return { isValid: false, error: 'Passwords do not match' };
  }

  return { isValid: true };
}

/**
 * Validate required field
 */
export function validateRequired(value: string, fieldName: string): ValidationResult {
  if (!value || value.trim().length === 0) {
    return { isValid: false, error: `${fieldName} is required` };
  }

  return { isValid: true };
}

/**
 * Validate string length
 */
export function validateLength(
  value: string,
  min: number,
  max: number,
  fieldName: string
): ValidationResult {
  if (value.length < min) {
    return {
      isValid: false,
      error: `${fieldName} must be at least ${min} characters`,
    };
  }

  if (value.length > max) {
    return {
      isValid: false,
      error: `${fieldName} must be at most ${max} characters`,
    };
  }

  return { isValid: true };
}

/**
 * Validate URL format
 */
export function validateUrl(url: string, fieldName: string): ValidationResult {
  if (!url) {
    return { isValid: true }; // URL is optional
  }

  try {
    new URL(url);
    return { isValid: true };
  } catch {
    return { isValid: false, error: `${fieldName} must be a valid URL` };
  }
}

/**
 * Validate phone number (basic)
 */
export function validatePhoneNumber(phone: string): ValidationResult {
  if (!phone) {
    return { isValid: true }; // Phone is optional
  }

  const phonePattern = /^\+?[1-9]\d{1,14}$/;
  if (!phonePattern.test(phone.replace(/\s/g, ''))) {
    return { isValid: false, error: 'Invalid phone number format' };
  }

  return { isValid: true };
}

/**
 * Get password strength level
 */
export function getPasswordStrength(password: string): {
  level: 'weak' | 'medium' | 'strong' | 'very-strong';
  score: number;
  feedback: string;
} {
  let score = 0;
  const feedback: string[] = [];

  // Length check
  if (password.length >= 8) score += 1;
  if (password.length >= 12) score += 1;
  if (password.length >= 16) score += 1;

  // Character variety checks
  if (/[a-z]/.test(password)) {
    score += 1;
  } else {
    feedback.push('Add lowercase letters');
  }

  if (/[A-Z]/.test(password)) {
    score += 1;
  } else {
    feedback.push('Add uppercase letters');
  }

  if (/\d/.test(password)) {
    score += 1;
  } else {
    feedback.push('Add numbers');
  }

  if (/[@$!%*?&#]/.test(password)) {
    score += 1;
  } else {
    feedback.push('Add special characters');
  }

  // Determine level
  let level: 'weak' | 'medium' | 'strong' | 'very-strong';
  if (score <= 3) {
    level = 'weak';
  } else if (score <= 5) {
    level = 'medium';
  } else if (score <= 6) {
    level = 'strong';
  } else {
    level = 'very-strong';
  }

  return {
    level,
    score,
    feedback: feedback.join(', ') || 'Strong password!',
  };
}
