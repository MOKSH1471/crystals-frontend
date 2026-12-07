import React from 'react';

interface GoldThreadProps {
  className?: string;
  variant?: 'full' | 'center' | 'subtle';
}

export const GoldThread: React.FC<GoldThreadProps> = ({ className = '', variant = 'full' }) => {
  if (variant === 'center') {
    return <div className={`gold-thread-center ${className}`} aria-hidden="true" />;
  }

  return (
    <div
      className={`gold-thread ${className}`}
      style={{
        opacity: variant === 'subtle' ? 0.5 : 1,
      }}
      aria-hidden="true"
    />
  );
};

export default GoldThread;
