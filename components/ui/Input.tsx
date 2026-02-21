/**
 * Input Component
 * 
 * Reusable input component with custom styling and error handling
 */

import React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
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
      error,
      helperText,
      fullWidth = false,
      leftIcon,
      rightIcon,
      className = '',
      id,
      disabled,
      style,
      ...props
    },
    ref
  ) => {
    // Generate unique ID if not provided
    const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;

    // Base input styles
    const baseStyles = ['input', 'input-bordered'];

    // Error styles
    const errorStyles = error ? ['input-error'] : [];

    // Width styles
    const widthStyles = fullWidth ? ['w-full'] : [];

    const paddingStyles = ['px-4', 'py-3'];

    const inputPaddingStyle = {
      paddingLeft: leftIcon ? '2.75rem' : undefined,
      paddingRight: rightIcon ? '2.75rem' : undefined,
    } as React.CSSProperties;

    // Combine styles
    const inputStyles = [
      ...baseStyles,
      ...errorStyles,
      ...widthStyles,
      ...paddingStyles,
      className,
    ].join(' ');

    const containerStyles = fullWidth ? 'w-full' : '';

    return (
      <div className={`form-control ${containerStyles}`}>
        {/* Label */}
        {label && (
          <label htmlFor={inputId} className="label">
            <span className="label-text">{label}</span>
          </label>
        )}

        {/* Input Container */}
        <div className="relative">
          {/* Left Icon */}
          {leftIcon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-base-content/50">
              {leftIcon}
            </div>
          )}

          {/* Input */}
          <input
            ref={ref}
            id={inputId}
            disabled={disabled}
            className={inputStyles}
            style={{ ...style, ...inputPaddingStyle }}
            {...props}
          />

          {/* Right Icon */}
          {rightIcon && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-base-content/50">
              {rightIcon}
            </div>
          )}
        </div>

        {/* Error or Helper Text */}
        {error && (
          <label className="label">
            <span className="label-text-alt text-error flex items-center gap-1">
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
            </span>
          </label>
        )}

        {!error && helperText && (
          <label className="label">
            <span className="text-xs label-text-alt text-base-content/60 wrap-break-word">{helperText}</span>
          </label>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
