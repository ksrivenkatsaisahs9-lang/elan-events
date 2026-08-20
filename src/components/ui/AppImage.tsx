'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface AppImageProps {
  src: string;
  alt: string;
  aspectRatio?: 'hero' | 'landscape' | 'gallery' | 'portrait' | 'square' | 'auto';
  fill?: boolean;
  width?: number;
  height?: number;
  priority?: boolean;
  className?: string;
  containerClassName?: string;
}

export const AppImage: React.FC<AppImageProps> = ({
  src,
  alt,
  aspectRatio = 'landscape',
  fill = true,
  width,
  height,
  priority = false,
  className,
  containerClassName,
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);

  const aspectClasses = {
    hero: 'aspect-[21/9]',
    landscape: 'aspect-[16/10]',
    gallery: 'aspect-[4/3]',
    portrait: 'aspect-[3/4]',
    square: 'aspect-square',
    auto: '',
  };

  const fallbackImage = 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?q=80&w=1200&auto=format&fit=crop';

  return (
    <div
      className={cn(
        'relative overflow-hidden bg-muted-charcoal/10 transition-all duration-500',
        aspectRatio !== 'auto' && aspectClasses[aspectRatio],
        containerClassName
      )}
    >
      {fill ? (
        <Image
          src={error ? fallbackImage : src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className={cn(
            'object-cover transition-transform duration-700 ease-out hover:scale-105',
            isLoading ? 'scale-105 blur-sm opacity-60' : 'scale-100 blur-0 opacity-100',
            className
          )}
          onLoad={() => setIsLoading(false)}
          onError={() => {
            setError(true);
            setIsLoading(false);
          }}
        />
      ) : (
        <Image
          src={error ? fallbackImage : src}
          alt={alt}
          width={width || 800}
          height={height || 600}
          priority={priority}
          className={cn(
            'object-cover transition-transform duration-700 ease-out',
            isLoading ? 'blur-sm opacity-60' : 'blur-0 opacity-100',
            className
          )}
          onLoad={() => setIsLoading(false)}
          onError={() => {
            setError(true);
            setIsLoading(false);
          }}
        />
      )}
    </div>
  );
};
