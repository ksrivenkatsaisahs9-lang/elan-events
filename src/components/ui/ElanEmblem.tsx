import React from 'react';

interface ElanEmblemProps {
  className?: string;
  size?: number;
  color?: string;
}

/**
 * Custom ELAN Architectural Monogram (É + L)
 * Proprietary geometric emblem designed for ELAN EVENTS.
 * Features interlocking E and L architectural glyphs with an acute accent crest.
 */
export const ElanEmblem: React.FC<ElanEmblemProps> = ({
  className = '',
  size = 24,
  color,
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill={color ? color : 'currentColor'}
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Accent acute crest representing ÉLAN */}
      <path
        d="M17.5 2.5H23L20 5.5H14.5L17.5 2.5Z"
        fill="currentColor"
      />

      {/* Main Architectural Monogram Structure (E + L) */}
      {/* Left primary vertical spine of E */}
      <rect x="5" y="6" width="2.75" height="21" rx="0.5" />

      {/* Top horizontal beam of E */}
      <rect x="5" y="6" width="18" height="2.75" rx="0.5" />

      {/* Middle horizontal tier of E */}
      <rect x="5" y="15.25" width="12" height="2.5" rx="0.5" />

      {/* Shared baseline foundation uniting E and L */}
      <rect x="5" y="24.25" width="22" height="2.75" rx="0.5" />

      {/* Vertical architectural column of L intersecting through center */}
      <rect x="14.5" y="10.5" width="2.75" height="15" rx="0.5" />

      {/* Right vertical finishing serif / terminal accent on L base */}
      <rect x="24.25" y="20.5" width="2.75" height="4" rx="0.5" />
    </svg>
  );
};
