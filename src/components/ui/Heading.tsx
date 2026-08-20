import React from 'react';
import { cn } from '@/lib/utils';

interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  level?: 1 | 2 | 3 | 4;
  display?: 'xl' | 'lg' | 'h1' | 'h2' | 'h3';
  children: React.ReactNode;
  className?: string;
}

export const Heading: React.FC<HeadingProps> = ({
  level = 2,
  display,
  children,
  className,
  ...props
}) => {
  const Tag = (`h${level}` as unknown) as React.ElementType;

  const displayStyles = {
    xl: 'display-xl',
    lg: 'display-lg',
    h1: 'heading-1',
    h2: 'heading-2',
    h3: 'heading-3',
  };

  const defaultDisplayMap: Record<number, keyof typeof displayStyles> = {
    1: 'h1',
    2: 'h2',
    3: 'h3',
    4: 'h3',
  };

  const chosenDisplay = display || defaultDisplayMap[level];

  return (
    <Tag className={cn(displayStyles[chosenDisplay], className)} {...props}>
      {children}
    </Tag>
  );
};
