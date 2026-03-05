/**
 * OTPInput Component
 * Modern 6-digit OTP input with auto-focus and auto-submit
 */

'use client';

import { useRef, useEffect, KeyboardEvent, ClipboardEvent } from 'react';
import { cn } from '@/lib/utils/helpers';

interface OTPInputProps {
  length?: number;
  value: string;
  onChange: (value: string) => void;
  onComplete?: (value: string) => void;
  disabled?: boolean;
  error?: boolean;
  autoFocus?: boolean;
}

export function OTPInput({
  length = 6,
  value,
  onChange,
  onComplete,
  disabled = false,
  error = false,
  autoFocus = true,
}: OTPInputProps) {
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Initialize refs array
  useEffect(() => {
    inputRefs.current = inputRefs.current.slice(0, length);
  }, [length]);

  // Auto-focus first input on mount
  useEffect(() => {
    if (autoFocus && inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, [autoFocus]);

  // Handle input change
  const handleChange = (index: number, digit: string) => {
    if (disabled) return;

    // Only allow digits
    const sanitizedDigit = digit.replace(/\D/g, '');

    if (sanitizedDigit.length > 1) {
      // Handle paste or multiple characters
      handlePaste(sanitizedDigit);
      return;
    }

    // Update value
    const newValue = value.split('');
    newValue[index] = sanitizedDigit;
    const updatedValue = newValue.join('').slice(0, length);
    onChange(updatedValue);

    // Move to next input if digit was entered
    if (sanitizedDigit && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }

    // Call onComplete if all digits are filled
    if (updatedValue.length === length && onComplete) {
      onComplete(updatedValue);
    }
  };

  // Handle keydown for backspace
  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (disabled) return;

    if (e.key === 'Backspace') {
      e.preventDefault();

      const newValue = value.split('');

      if (newValue[index]) {
        // Clear current digit
        newValue[index] = '';
        onChange(newValue.join(''));
      } else if (index > 0) {
        // Move to previous input and clear it
        newValue[index - 1] = '';
        onChange(newValue.join(''));
        inputRefs.current[index - 1]?.focus();
      }
    } else if (e.key === 'ArrowLeft' && index > 0) {
      e.preventDefault();
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowRight' && index < length - 1) {
      e.preventDefault();
      inputRefs.current[index + 1]?.focus();
    }
  };

  // Handle paste
  const handlePaste = (pastedData: string) => {
    if (disabled) return;

    const digits = pastedData.replace(/\D/g, '').slice(0, length);
    onChange(digits);

    // Focus on the next empty input or the last input
    const nextIndex = Math.min(digits.length, length - 1);
    inputRefs.current[nextIndex]?.focus();

    // Call onComplete if all digits are filled
    if (digits.length === length && onComplete) {
      onComplete(digits);
    }
  };

  // Handle paste event
  const onPaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text');
    handlePaste(pastedData);
  };

  // Get digit at index
  const getDigit = (index: number) => {
    return value[index] || '';
  };

  return (
    <div className="flex gap-2 sm:gap-3 justify-center">
      {Array.from({ length }).map((_, index) => (
        <input
          key={index}
          ref={(el) => {
            inputRefs.current[index] = el;
          }}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={getDigit(index)}
          onChange={(e) => handleChange(index, e.target.value)}
          onKeyDown={(e) => handleKeyDown(index, e)}
          onPaste={onPaste}
          disabled={disabled}
          className={cn(
            'w-12 h-12 sm:w-14 sm:h-14 text-center text-xl sm:text-2xl font-semibold',
            'rounded-lg border-2 transition-all',
            'focus:outline-none focus:ring-2 focus:ring-offset-2',
            'bg-base-100 text-base-content',
            error
              ? 'border-error focus:border-error focus:ring-error'
              : 'border-base-300 focus:border-primary focus:ring-primary',
            disabled && 'opacity-50 cursor-not-allowed',
            !disabled && 'hover:border-base-400'
          )}
          aria-label={`Digit ${index + 1}`}
        />
      ))}
    </div>
  );
}
