'use client';

import React from 'react';

export interface ContactErrorProps {
  message: string;
  onRetry?: () => void;
}

export const ContactError: React.FC<ContactErrorProps> = ({ message, onRetry }) => {
  return (
    <div
      className="p-4 bg-red-50 border border-red-200 rounded-[2px] text-xs text-red-700 font-sans flex items-center justify-between"
      role="alert"
    >
      <span>{message}</span>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="ml-3 font-mono font-medium underline uppercase text-[11px] cursor-pointer hover:text-red-900"
        >
          TRY AGAIN
        </button>
      )}
    </div>
  );
};
