import React from 'react';
import { cn } from '@/lib/utils';

interface EyebrowProps {
  children: React.ReactNode;
  className?: string;
}

export const Eyebrow: React.FC<EyebrowProps> = ({ children, className }) => {
  return (
    <span className={cn('eyebrow block mb-3', className)}>
      {children}
    </span>
  );
};
