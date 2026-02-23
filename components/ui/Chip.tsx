/**
 * Chip Component
 * Reusable chip/tag component with optional remove functionality
 */

'use client';

import { X } from 'lucide-react';
import { type ReactNode } from 'react';

interface ChipProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'accent' | 'info' | 'success' | 'warning' | 'error';
  size?: 'sm' | 'md' | 'lg';
  onRemove?: () => void;
  className?: string;
}

export default function Chip({
  children,
  variant = 'primary',
  size = 'md',
  onRemove,
  className = '',
}: ChipProps) {
  const variantClasses = {
    primary: 'bg-primary/10 text-primary hover:bg-primary/20',
    secondary: 'bg-secondary/10 text-secondary hover:bg-secondary/20',
    accent: 'bg-accent/10 text-accent hover:bg-accent/20',
    info: 'bg-info/10 text-info hover:bg-info/20',
    success: 'bg-success/10 text-success hover:bg-success/20',
    warning: 'bg-warning/10 text-warning hover:bg-warning/20',
    error: 'bg-error/10 text-error hover:bg-error/20',
  };

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-sm',
    lg: 'px-3 py-1.5 text-sm',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md font-medium transition-colors ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
    >
      <span>{children}</span>
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          className="hover:scale-110 transition-transform"
          aria-label="Remove"
        >
          <X className="w-3 h-3" />
        </button>
      )}
    </span>
  );
}
