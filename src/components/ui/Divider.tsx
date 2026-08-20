import React from 'react';
import { cn } from '@/lib/utils';

interface DividerProps {
  className?: string;
  dark?: boolean;
}

export const Divider: React.FC<DividerProps> = ({ className, dark = false }) => {
  return (
    <hr
      className={cn(
        'w-full border-t border-0 my-8 transition-colors',
        dark ? 'border-ivory/15' : 'border-border-subtle',
        className
      )}
    />
  );
};
