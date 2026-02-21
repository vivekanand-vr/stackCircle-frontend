/**
 * Button Component
 * 
 * Reusable button component with DaisyUI styling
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
    // Base DaisyUI button class
    const baseStyles = ['btn'];

    // Variant styles using DaisyUI classes
    const variantStyles = {
      primary: ['btn-primary'],
      secondary: ['btn-secondary'],
      outline: ['btn-outline', 'btn-primary'],
      ghost: ['btn-ghost'],
    };

    // Size styles using DaisyUI classes
    const sizeStyles = {
      sm: ['btn-sm'],
      md: ['btn-md'],
      lg: ['btn-lg'],
    };

    // Width styles
    const widthStyles = fullWidth ? ['btn-block'] : [];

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
          <span className="loading loading-spinner loading-sm"></span>
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
