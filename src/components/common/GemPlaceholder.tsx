import React from 'react';

interface GemPlaceholderProps {
  categorySlug?: string;
  name?: string;
  className?: string;
}

export const GemPlaceholder: React.FC<GemPlaceholderProps> = ({
  categorySlug = '',
  name = '',
  className = '',
}) => {
  return (
    <div className={`gem-placeholder ${className}`} style={{ width: '100%', height: '100%', minHeight: '220px' }}>
      <svg width="64" height="64" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <polygon points="50,15 85,45 50,85 15,45" stroke="#B08D42" strokeWidth="2.5" fill="#F3EEE1" />
        <polygon points="50,25 75,45 50,75 25,45" stroke="#E4C97A" strokeWidth="1.5" fill="#B08D42" fillOpacity="0.1" />
        <line x1="50" y1="15" x2="50" y2="85" stroke="#B08D42" strokeWidth="1.5" />
        <line x1="15" y1="45" x2="85" y2="45" stroke="#B08D42" strokeWidth="1.5" />
      </svg>
      <span
        style={{
          marginTop: '12px',
          fontSize: '0.8rem',
          color: 'var(--stone-muted)',
          fontFamily: 'var(--font-display)',
          letterSpacing: '0.05em',
          textTransform: 'uppercase',
          textAlign: 'center',
          padding: '0 12px',
        }}
      >
        {name || categorySlug || 'Sacred Gemstone'}
      </span>
    </div>
  );
};
