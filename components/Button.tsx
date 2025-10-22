'use client';

import clsx from 'clsx';
import { ButtonHTMLAttributes, forwardRef } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'neon';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      isLoading = false,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      'inline-flex items-center justify-center font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 active:scale-95 relative overflow-hidden';

    const variantStyles = {
      primary:
        'bg-gradient-to-r from-brand-orange to-brand-pink text-white hover:shadow-neon-orange hover:from-brand-pink hover:to-brand-orange focus:ring-brand-orange',
      secondary:
        'bg-gradient-to-r from-brand-lavender to-brand-mint text-brand-slate hover:shadow-neon-pink hover:from-brand-mint hover:to-brand-lavender focus:ring-brand-mint',
      outline:
        'border-2 border-brand-orange text-brand-orange hover:bg-brand-orange hover:text-white hover:shadow-neon-orange focus:ring-brand-orange',
      ghost:
        'text-brand-slate dark:text-brand-lavender hover:bg-gradient-to-r hover:from-brand-lavender/20 hover:to-brand-mint/20 focus:ring-brand-lavender',
      neon: 'bg-brand-pink text-white hover:shadow-neon-pink hover:shadow-2xl hover:brightness-110 focus:ring-brand-pink',
    };

    const sizeStyles = {
      sm: 'px-4 py-2 text-sm rounded-lg',
      md: 'px-6 py-3 text-base rounded-xl',
      lg: 'px-8 py-4 text-lg rounded-2xl',
    };

    return (
      <button
        ref={ref}
        className={clsx(
          baseStyles,
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading ? (
          <>
            <svg
              className="animate-spin -ml-1 mr-2 h-4 w-4"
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
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            Loading...
          </>
        ) : (
          children
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
