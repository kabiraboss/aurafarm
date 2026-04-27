import React from 'react';
import { motion } from 'framer-motion';

const Card = ({ children, style, hover = true, ...props }) => {
  const baseStyle = {
    backgroundColor: 'var(--color-surface)',
    borderRadius: 'var(--radius-lg)',
    overflow: 'hidden',
    boxShadow: 'var(--shadow-md)',
    ...style
  };

  if (hover) {
    return (
      <motion.div
        style={baseStyle}
        whileHover={{ y: -5, boxShadow: 'var(--shadow-lg)' }}
        transition={{ duration: 0.2 }}
        {...props}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div style={baseStyle} {...props}>
      {children}
    </div>
  );
};

export default Card;
