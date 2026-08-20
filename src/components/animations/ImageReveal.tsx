'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface ImageRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export const ImageReveal: React.FC<ImageRevealProps> = ({
  children,
  delay = 0,
  className,
}) => {
  return (
    <div className={`relative overflow-hidden ${className || ''}`}>
      <motion.div
        initial={{ opacity: 0, scale: 1.06 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{
          duration: 1.2,
          delay,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        {children}
      </motion.div>
    </div>
  );
};
