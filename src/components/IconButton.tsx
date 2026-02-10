/**
 * IconButton Component
 * Icon-only buttons with Fillet, Round, and Square variants
 */

import React from 'react';

export type IconButtonVariant = 'primary' | 'outline' | 'ghost';
export type IconButtonSize = 'small' | 'medium' | 'large';
export type IconButtonShape = 'fillet' | 'round' | 'square';
export type IconButtonIntent = 'default' | 'danger';

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: IconButtonVariant;
  size?: IconButtonSize;
  shape?: IconButtonShape;
  intent?: IconButtonIntent;
  icon: React.ReactNode;
}

const baseStyles = 'inline-flex items-center justify-center flex-shrink-0 transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-50';

const sizeStyles: Record<IconButtonSize, string> = {
  small: 'w-button-sm h-button-sm',
  medium: 'w-button-md h-button-md',
  large: 'w-button-lg h-button-lg',
};

const shapeStyles: Record<IconButtonShape, string> = {
  fillet: 'rounded-md',
  round: 'rounded-full',
  square: 'rounded-none',
};

const variantStyles: Record<IconButtonIntent, Record<IconButtonVariant, string>> = {
  default: {
    primary: 'bg-primary-600 text-white hover:bg-primary-700 active:bg-primary-500 disabled:bg-neutral-300',
    outline: 'border border-neutral-400 text-neutral-700 bg-transparent hover:border-neutral-500 hover:bg-neutral-50 active:bg-neutral-100 disabled:border-neutral-300 disabled:text-neutral-400',
    ghost: 'text-neutral-700 bg-transparent hover:bg-neutral-100 active:bg-neutral-200 disabled:text-neutral-400',
  },
  danger: {
    primary: 'bg-danger-600 text-white hover:bg-danger-700 active:bg-danger-500 disabled:bg-neutral-300',
    outline: 'border border-danger-600 text-danger-600 bg-transparent hover:border-danger-700 hover:bg-danger-50 active:bg-danger-100 disabled:border-neutral-300 disabled:text-neutral-400',
    ghost: 'text-danger-600 bg-transparent hover:bg-danger-50 active:bg-danger-100 disabled:text-neutral-400',
  },
};

export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  (
    {
      variant = 'primary',
      size = 'medium',
      shape = 'fillet',
      intent = 'default',
      icon,
      className = '',
      ...props
    },
    ref
  ) => {
    const classes = [
      baseStyles,
      sizeStyles[size],
      shapeStyles[shape],
      variantStyles[intent][variant],
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <button ref={ref} className={classes} {...props}>
        {icon}
      </button>
    );
  }
);

IconButton.displayName = 'IconButton';
