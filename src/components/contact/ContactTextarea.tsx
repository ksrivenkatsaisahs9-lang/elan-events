'use client';

import React from 'react';
import { cn } from '@/lib/utils';

export interface ContactTextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  id: string;
  name: string;
  label: string;
  error?: string;
  required?: boolean;
  containerClassName?: string;
}

export const ContactTextarea: React.FC<ContactTextareaProps> = ({
  id,
  name,
  label,
  rows = 4,
  value,
  onChange,
  placeholder,
  error,
  required = false,
  containerClassName,
  className,
  ...props
}) => {
  return (
    <div className={containerClassName}>
      <label
        htmlFor={id}
        className="block font-sans text-[11px] uppercase tracking-[0.18em] font-medium text-ink mb-1.5"
      >
        {label} {required && <span className="text-[#B69A72]" aria-hidden="true">*</span>}
      </label>
      <textarea
        id={id}
        name={name}
        rows={rows}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        aria-required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(
          'w-full bg-ivory border px-4 py-3 text-sm text-ink outline-none transition-all duration-300 rounded-[2px] focus:border-[#B69A72] focus:ring-1 focus:ring-[#B69A72] placeholder:text-muted-charcoal/40 font-sans',
          error ? 'border-red-400 focus:border-red-500' : 'border-border-subtle',
          className
        )}
        {...props}
      />
      {error && (
        <p id={`${id}-error`} className="text-xs text-red-600 mt-1.5 font-sans" role="alert">
          {error}
        </p>
      )}
    </div>
  );
};
