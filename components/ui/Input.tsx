/**
 * Input Component
 * 
 * Reusable input component with purple neon styling and error handling
 */

import React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  labelInline?: boolean; // If true, label appears inline on the left
  error?: string;
  helperText?: string;
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      labelInline = false,
      error,
      helperText,
      fullWidth = false,
      leftIcon,
      rightIcon,
      className = '',
      id,
      disabled,
      ...props
    },
    ref
  ) => {
    // Generate unique ID if not provided
    const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;

    // Base input styles
    const baseStyles = [
      'w-full',
      'px-4',
      'py-2.5',
      'rounded-lg',
      'bg-base-200',
      'border',
      'border-[rgb(var(--border))]',
      'text-base-content',
      'placeholder:text-base-content/50',
      'transition-all',
      'duration-200',
      'focus:outline-none',
      'focus:ring-2',
      'focus:ring-[rgb(var(--primary))]',
      'focus:border-transparent',
      'disabled:opacity-50',
      'disabled:cursor-not-allowed',
    ];

    // Error styles
    const errorStyles = error
      ? ['border-[rgb(var(--error))]', 'focus:ring-[rgb(var(--error))]', 'focus:ring-opacity-50']
      : [];

    // Icon padding
    const iconPadding = {
      left: leftIcon ? ['pl-11'] : [],
      right: rightIcon ? ['pr-11'] : [],
    };

    // Combine styles
    const inputStyles = [
      ...baseStyles,
      ...errorStyles,
      ...iconPadding.left,
      ...iconPadding.right,
      className,
    ].join(' ');

    const containerStyles = fullWidth ? 'w-full' : '';

    // Inline label layout
    if (labelInline && label) {
      return (
        <div className={`flex items-center gap-3 ${containerStyles}`}>
          {/* Inline Label */}
          <label
            htmlFor={inputId}
            className="font-medium text-base-content whitespace-nowrap min-w-16"
          >
            {label}
          </label>

          {/* Input Container */}
          <div className="relative flex-1">
            {/* Left Icon */}
            {leftIcon && (
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-base-content/60">
                {leftIcon}
              </div>
            )}

            {/* Input */}
            <input ref={ref} id={inputId} disabled={disabled} className={inputStyles} {...props} />

            {/* Right Icon */}
            {rightIcon && (
              <div className="absolute right-3 top-1/2 -translate-y-1/2 text-base-content/60">
                {rightIcon}
              </div>
            )}
          </div>

          {/* Error or Helper Text - Below inline layout */}
          {error && (
            <p className="absolute mt-1.5 text-sm text-error flex items-center gap-1">
              <svg
                className="w-4 h-4"
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
              {error}
            </p>
          )}
        </div>
      );
    }

    // Default vertical label layout
    return (
      <div className={containerStyles}>
        {/* Label */}
        {label && (
          <label htmlFor={inputId} className="block font-medium text-base-content mb-2">
            {label}
          </label>
        )}

        {/* Input Container */}
        <div className="relative">
          {/* Left Icon */}
          {leftIcon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-base-content/60">
              {leftIcon}
            </div>
          )}

          {/* Input */}
          <input ref={ref} id={inputId} disabled={disabled} className={inputStyles} {...props} />

          {/* Right Icon */}
          {rightIcon && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-base-content/60">
              {rightIcon}
            </div>
          )}
        </div>

        {/* Error or Helper Text */}
        {error && (
          <p className="mt-1.5 text-sm text-error flex items-center gap-1">
            <svg
              className="w-4 h-4"
              fill="currentColor"
              viewBox="0 0 20 20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                clipRule="evenodd"
              />
            </svg>
            {error}
          </p>
        )}

        {!error && helperText && (
          <p className="mt-1.5 text-sm text-base-content/60">{helperText}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
