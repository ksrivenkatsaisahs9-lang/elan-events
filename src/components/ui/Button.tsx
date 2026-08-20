import React from 'react';
import { cn } from '@/lib/utils';
import { Icon } from './Icon';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'text';
  size?: 'sm' | 'md' | 'lg';
  icon?: string;
  iconPosition?: 'left' | 'right';
  children: React.ReactNode;
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'right',
  children,
  className,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-sans btn-text transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent-cyan/50 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer';

  const variants = {
    primary: 'bg-accent-cyan text-ink hover:bg-accent-cyan-hover shadow-sm hover:shadow active:scale-[0.99]',
    secondary: 'bg-ink text-ivory hover:bg-ink-light active:scale-[0.99]',
    outline: 'bg-transparent border border-border-subtle text-ink hover:border-ink hover:bg-ink/5 active:scale-[0.99]',
    text: 'bg-transparent text-ink hover:text-accent-cyan p-0 tracking-widest underline-offset-8 hover:underline',
  };

  const sizes = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-6 py-3.5 text-xs sm:text-sm',
    lg: 'px-8 py-4 text-sm sm:text-base',
  };

  return (
    <button
      className={cn(
        baseStyles,
        variant !== 'text' && sizes[size],
        variants[variant],
        className
      )}
      {...props}
    >
      {icon && iconPosition === 'left' && (
        <Icon name={icon} size={16} className="mr-2 transition-transform group-hover:-translate-x-1" />
      )}
      <span>{children}</span>
      {icon && iconPosition === 'right' && (
        <Icon name={icon} size={16} className="ml-2 transition-transform group-hover:translate-x-1" />
      )}
    </button>
  );
};
