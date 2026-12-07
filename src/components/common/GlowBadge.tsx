import React from 'react';

interface GlowBadgeProps {
  style?: React.CSSProperties;
  children: React.ReactNode;
  variant?: 'gold' | 'sage' | 'clay';
  className?: string;
  dot?: boolean;
}

export const GlowBadge: React.FC<GlowBadgeProps> = ({
  children,
  variant = 'gold',
  className = '',
  dot = true,
  style,
}) => {
  return (
    <span style={style} className={`badge badge-${variant} ${className}`}>
      {dot && (
        <span
          style={{
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            backgroundColor: 'currentColor',
            display: 'inline-block',
          }}
        />
      )}
      {children}
    </span>
  );
};

export default GlowBadge;
