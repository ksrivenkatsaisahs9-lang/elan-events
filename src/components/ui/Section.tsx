import React from 'react';
import { cn } from '@/lib/utils';

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  darkBg?: boolean;
  padding?: 'none' | 'compact' | 'default' | 'spacious';
  className?: string;
  id?: string;
}

export const Section: React.FC<SectionProps> = ({
  children,
  darkBg = false,
  padding = 'default',
  className,
  id,
  ...props
}) => {
  const paddingClasses = {
    none: 'py-0',
    compact: 'py-12 md:py-16 lg:py-20',
    default: 'py-20 md:py-28 lg:py-36',
    spacious: 'py-28 md:py-36 lg:py-48',
  };

  return (
    <section
      id={id}
      className={cn(
        'w-full relative transition-colors duration-300',
        darkBg ? 'bg-dark-slate text-ivory' : 'bg-ivory text-ink',
        paddingClasses[padding],
        className
      )}
      {...props}
    >
      {children}
    </section>
  );
};
