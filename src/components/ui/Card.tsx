import React from 'react';
import { cn } from '@/lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: 'minimal' | 'bordered' | 'dark';
  className?: string;
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'minimal',
  className,
  ...props
}) => {
  const variantClasses = {
    minimal: 'bg-transparent border-0',
    bordered: 'bg-ivory border border-border-subtle p-6 sm:p-8',
    dark: 'bg-dark-slate border border-ivory/10 p-6 sm:p-8 text-ivory',
  };

  return (
    <div
      className={cn(
        'group transition-all duration-300',
        variantClasses[variant],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
