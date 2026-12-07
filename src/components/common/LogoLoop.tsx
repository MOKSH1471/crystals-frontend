import React from 'react';
import './LogoLoop.css';

export interface LogoLoopItem {
  icon?: React.ReactNode;
  text: string;
}

export interface LogoLoopProps {
  items: LogoLoopItem[];
  speed?: number; // seconds
  className?: string;
  style?: React.CSSProperties;
}

export const LogoLoop: React.FC<LogoLoopProps> = ({
  items,
  speed = 28,
  className = '',
  style,
}) => {
  return (
    <div className={`logo-loop-container ${className}`.trim()} style={style}>
      <div className="logo-loop-track" style={{ animationDuration: `${speed}s` }}>
        {items.map((item, idx) => (
          <div
            key={`a-${idx}`}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.65rem',
              fontSize: '0.875rem',
              fontWeight: 500,
              letterSpacing: '0.04em',
              color: 'var(--ink-secondary)',
              whiteSpace: 'nowrap',
            }}
          >
            {item.icon && <span style={{ color: 'var(--gold-primary)' }}>{item.icon}</span>}
            <span>{item.text}</span>
          </div>
        ))}
      </div>

      <div className="logo-loop-track" aria-hidden="true" style={{ animationDuration: `${speed}s` }}>
        {items.map((item, idx) => (
          <div
            key={`b-${idx}`}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.65rem',
              fontSize: '0.875rem',
              fontWeight: 500,
              letterSpacing: '0.04em',
              color: 'var(--ink-secondary)',
              whiteSpace: 'nowrap',
            }}
          >
            {item.icon && <span style={{ color: 'var(--gold-primary)' }}>{item.icon}</span>}
            <span>{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LogoLoop;
