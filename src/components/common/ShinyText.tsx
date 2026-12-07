import React from 'react';
import './ShinyText.css';

export interface ShinyTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  text?: string;
  children?: React.ReactNode;
  disabled?: boolean;
  speed?: number; // seconds
  variant?: 'sheen' | 'gold';
  className?: string;
  style?: React.CSSProperties;
}

export const ShinyText: React.FC<ShinyTextProps> = ({
  text,
  children,
  disabled = false,
  speed = 4,
  variant = 'gold',
  className = '',
  style,
  ...rest
}) => {
  const content = text || children;

  return (
    <span
      className={`shiny-text ${variant === 'gold' ? 'shiny-text--gold' : ''} ${disabled ? 'disabled' : ''} ${className}`.trim()}
      style={{
        animationDuration: `${speed}s`,
        ...style,
      }}
      {...rest}
    >
      {content}
    </span>
  );
};

export default ShinyText;
