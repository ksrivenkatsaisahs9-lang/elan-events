'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface HoverImageProps {
  children: React.ReactNode;
  scale?: number;
  className?: string;
}

export const HoverImage: React.FC<HoverImageProps> = ({
  children,
  scale = 1.04,
  className,
}) => {
  return (
    <motion.div
      whileHover={{ scale }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`overflow-hidden ${className || ''}`}
    >
      {children}
    </motion.div>
  );
};
