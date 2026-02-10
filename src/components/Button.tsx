/**
 * Button Component
 * Based on TapTap Design System specifications
 */

import React from 'react';

export type ButtonVariant = 'primary' | 'outline' | 'ghost' | 'link';
export type ButtonSize = 'small' | 'medium' | 'large';
export type ButtonIntent = 'default' | 'danger';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  intent?: ButtonIntent;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  children?: React.ReactNode;
}

const baseStyles = 'inline-flex items-center justify-center gap-1 font-sans transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-50';

const sizeStyles: Record<ButtonSize, string> = {
  small: 'h-button-sm min-w-button-min-sm px-1 text-caption font-medium',
  medium: 'h-button-md min-w-button-min-md px-2 text-body font-medium',
  large: 'h-button-lg min-w-button-min-lg px-2 text-subtitle font-medium',
};

const variantStyles: Record<ButtonIntent, Record<ButtonVariant, string>> = {
  default: {
    primary: 'bg-primary-600 text-white hover:bg-primary-700 active:bg-primary-500 disabled:bg-neutral-300',
    outline: 'border border-neutral-400 text-neutral-700 bg-transparent hover:border-neutral-500 hover:bg-neutral-50 active:bg-neutral-100 disabled:border-neutral-300 disabled:text-neutral-400',
    ghost: 'text-neutral-700 bg-transparent hover:bg-neutral-100 active:bg-neutral-200 disabled:text-neutral-400',
    link: 'text-primary-600 bg-transparent hover:text-primary-700 active:text-primary-500 disabled:text-neutral-400 px-0 min-w-0',
  },
  danger: {
    primary: 'bg-danger-600 text-white hover:bg-danger-700 active:bg-danger-500 disabled:bg-neutral-300',
    outline: 'border border-danger-600 text-danger-600 bg-transparent hover:border-danger-700 hover:bg-danger-50 active:bg-danger-100 disabled:border-neutral-300 disabled:text-neutral-400',
    ghost: 'text-danger-600 bg-transparent hover:bg-danger-50 active:bg-danger-100 disabled:text-neutral-400',
    link: 'text-danger-600 bg-transparent hover:text-danger-700 active:text-danger-500 disabled:text-neutral-400 px-0 min-w-0',
  },
};

const radiusStyles: Record<ButtonVariant, string> = {
  primary: 'rounded-md',
  outline: 'rounded-md',
  ghost: 'rounded-md',
  link: 'rounded-none',
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'medium',
      intent = 'default',
      leftIcon,
      rightIcon,
      children,
      className = '',
      ...props
    },
    ref
  ) => {
    const classes = [
      baseStyles,
      sizeStyles[size],
      variantStyles[intent][variant],
      radiusStyles[variant],
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <button ref={ref} className={classes} {...props}>
        {leftIcon && <span className="flex-shrink-0">{leftIcon}</span>}
        {children && <span>{children}</span>}
        {rightIcon && <span className="flex-shrink-0">{rightIcon}</span>}
      </button>
    );
  }
);

Button.displayName = 'Button';
