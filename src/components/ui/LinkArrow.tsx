import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Icon } from './Icon';

interface LinkArrowProps {
  href: string;
  children: React.ReactNode;
  className?: string;
}

export const LinkArrow: React.FC<LinkArrowProps> = ({ href, children, className }) => {
  return (
    <Link
      href={href}
      className={cn(
        'group inline-flex items-center btn-text text-ink hover:text-accent-cyan transition-colors duration-300',
        className
      )}
    >
      <span className="relative">
        {children}
        <span className="absolute bottom-0 left-0 w-0 h-px bg-accent-cyan transition-all duration-300 group-hover:w-full" />
      </span>
      <Icon
        name="ArrowUpRight"
        size={16}
        className="ml-1.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </Link>
  );
};
