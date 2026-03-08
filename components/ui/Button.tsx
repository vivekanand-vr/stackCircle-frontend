/**
 * Button Component
 * A flexible button component built with Tailwind CSS and class-variance-authority
 * Supports variants, sizes, icons, and loading states
 */

import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils/helpers';
import { Loader2 } from 'lucide-react';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary:
          'bg-primary text-white hover:opacity-90 focus-visible:ring-primary active:scale-95',
        secondary:
          'bg-base-200 text-base-content hover:bg-base-300 focus-visible:ring-primary/50 active:scale-95',
        outline:
          'border-2 border-primary bg-transparent text-primary hover:bg-primary/10 focus-visible:ring-primary active:scale-95',
        ghost:
          'bg-transparent hover:bg-base-200 text-base-content focus-visible:ring-primary/50 active:scale-95',
        danger: 'bg-error text-white hover:opacity-90 focus-visible:ring-error active:scale-95',
        success:
          'bg-success text-white hover:opacity-90 focus-visible:ring-success active:scale-95',
        link: 'text-primary underline-offset-4 hover:underline hover:opacity-80',
      },
      size: {
        sm: 'h-8 px-3 text-sm',
        md: 'h-10 px-4 text-base',
        lg: 'h-12 px-6 text-lg',
        icon: 'h-10 w-10',
        'icon-sm': 'h-8 w-8',
        'icon-lg': 'h-12 w-12',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  /**
   * Whether the button is in a loading state
   */
  loading?: boolean;
  /**
   * Icon to display before the text
   */
  iconLeft?: React.ReactNode;
  /**
   * Icon to display after the text
   */
  iconRight?: React.ReactNode;
  /**
   * Whether the button should take full width of its container
   */
  fullWidth?: boolean;
  /**
   * Data attribute for guided tour
   */
  'data-tour'?: string;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      loading = false,
      disabled,
      iconLeft,
      iconRight,
      fullWidth = false,
      'data-tour': dataTour,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(buttonVariants({ variant, size }), fullWidth && 'w-full', className)}
        data-tour={dataTour}
        {...props}
      >
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            {children}
          </>
        ) : (
          <>
            {iconLeft && <span className="inline-flex shrink-0">{iconLeft}</span>}
            {children}
            {iconRight && <span className="inline-flex shrink-0">{iconRight}</span>}
          </>
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';

