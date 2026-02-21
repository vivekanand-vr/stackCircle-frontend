/**
 * Button Component
 * 
 * Reusable button component with purple neon styling
 */

import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  loading?: boolean;
  children: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      fullWidth = false,
      loading = false,
      disabled,
      className = '',
      children,
      ...props
    },
    ref
  ) => {
    // Base styles
    const baseStyles = [
      'inline-flex',
      'items-center',
      'justify-center',
      'font-medium',
      'rounded-lg',
      'transition-all',
      'duration-200',
      'focus:outline-none',
      'focus:ring-2',
      'focus:ring-offset-2',
      'disabled:opacity-50',
      'disabled:cursor-not-allowed',
      'disabled:pointer-events-none',
    ];

    // Variant styles
    const variantStyles = {
      primary: [
        'bg-[var(--color-primary)]',
        'text-white',
        'hover:bg-[var(--color-primary-hover)]',
        'active:bg-[var(--color-primary-active)]',
        'focus:ring-[var(--color-primary)]',
        'shadow-lg',
        'shadow-[var(--color-primary)]/30',
        'hover:shadow-[var(--color-primary)]/50',
        'hover:scale-[1.02]',
      ],
      secondary: [
        'bg-[var(--color-secondary)]',
        'text-white',
        'hover:bg-[var(--color-secondary-hover)]',
        'focus:ring-[var(--color-secondary)]',
        'shadow-lg',
        'shadow-[var(--color-secondary)]/30',
        'hover:shadow-[var(--color-secondary)]/50',
        'hover:scale-[1.02]',
      ],
      outline: [
        'bg-transparent',
        'border-2',
        'border-[var(--color-primary)]',
        'text-[var(--color-primary)]',
        'hover:bg-[var(--color-primary)]',
        'hover:text-white',
        'focus:ring-[var(--color-primary)]',
      ],
      ghost: [
        'bg-transparent',
        'text-[var(--text-primary)]',
        'hover:bg-[var(--color-hover)]',
        'focus:ring-[var(--color-primary)]',
      ],
    };

    // Size styles
    const sizeStyles = {
      sm: ['text-sm', 'px-3', 'py-1.5', 'gap-1.5'],
      md: ['text-base', 'px-5', 'py-2.5', 'gap-2'],
      lg: ['text-lg', 'px-7', 'py-3', 'gap-2.5'],
    };

    // Width styles
    const widthStyles = fullWidth ? ['w-full'] : [];

    // Combine all styles
    const buttonStyles = [
      ...baseStyles,
      ...variantStyles[variant],
      ...sizeStyles[size],
      ...widthStyles,
      className,
    ].join(' ');

    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={buttonStyles}
        {...props}
      >
        {loading && (
          <svg
            className="animate-spin h-5 w-5"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
