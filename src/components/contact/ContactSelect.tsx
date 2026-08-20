'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { FormSelectOption } from '@/data/contactConfig';

export interface ContactSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  id: string;
  name: string;
  label: string;
  options: FormSelectOption[];
  placeholder?: string;
  error?: string;
  required?: boolean;
  containerClassName?: string;
}

export const ContactSelect: React.FC<ContactSelectProps> = ({
  id,
  name,
  label,
  options,
  value,
  onChange,
  placeholder = 'Select...',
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
      <select
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        aria-required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(
          'w-full bg-ivory border px-4 py-3 text-sm text-ink outline-none transition-all duration-300 rounded-[2px] cursor-pointer focus:border-[#B69A72] focus:ring-1 focus:ring-[#B69A72] font-sans',
          error ? 'border-red-400 focus:border-red-500' : 'border-border-subtle',
          className
        )}
        {...props}
      >
        <option value="">{placeholder}</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && (
        <p id={`${id}-error`} className="text-xs text-red-600 mt-1.5 font-sans" role="alert">
          {error}
        </p>
      )}
    </div>
  );
};
