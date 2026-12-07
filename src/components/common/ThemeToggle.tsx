import React from 'react';
import { Sun, Moon, Sparkles } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export interface ThemeToggleProps {
  variant?: 'pill' | 'button' | 'compact';
  showLabel?: boolean;
  className?: string;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({
  variant = 'pill',
  showLabel = false,
  className = '',
}) => {
  const { theme, isDark, toggleTheme } = useTheme();

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleTheme();
    }
  };

  if (variant === 'button') {
    return (
      <button
        onClick={toggleTheme}
        onKeyDown={handleKeyDown}
        role="switch"
        aria-checked={isDark}
        aria-label={isDark ? 'Switch to Light mode' : 'Switch to Nautical Dark mode'}
        title={isDark ? 'Switch to Light mode' : 'Switch to Nautical Dark mode'}
        className={`theme-toggle-btn ${className}`}
        style={{
          background: isDark ? 'rgba(229, 195, 120, 0.12)' : 'var(--gold-tint)',
          border: '1px solid var(--line-hairline)',
          color: isDark ? 'var(--gold-bright)' : 'var(--gold-deep)',
          width: '38px',
          height: '38px',
          borderRadius: 'var(--radius-full)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <span
          style={{
            transform: isDark ? 'rotate(0deg) scale(1)' : 'rotate(90deg) scale(0)',
            opacity: isDark ? 1 : 0,
            transition: 'all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
            position: 'absolute',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Moon size={18} />
        </span>
        <span
          style={{
            transform: !isDark ? 'rotate(0deg) scale(1)' : 'rotate(-90deg) scale(0)',
            opacity: !isDark ? 1 : 0,
            transition: 'all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
            position: 'absolute',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Sun size={18} />
        </span>
      </button>
    );
  }

  if (variant === 'compact') {
    return (
      <div
        onClick={toggleTheme}
        onKeyDown={handleKeyDown}
        role="switch"
        tabIndex={0}
        aria-checked={isDark}
        aria-label={isDark ? 'Switch to Light mode' : 'Switch to Nautical Dark mode'}
        className={`theme-toggle-compact ${className}`}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          padding: '0.65rem 1rem',
          borderRadius: 'var(--radius-md)',
          background: isDark ? 'var(--ivory-raised)' : 'var(--ivory-raised)',
          border: '1px solid var(--line-hairline)',
          cursor: 'pointer',
          userSelect: 'none',
          transition: 'all 0.25s ease',
          width: '100%',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {isDark ? (
            <Moon size={16} style={{ color: 'var(--gold-bright)' }} />
          ) : (
            <Sun size={16} style={{ color: 'var(--gold-primary)' }} />
          )}
          <span style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--ink)' }}>
            {isDark ? 'Nautical Dark' : 'Ivory Light'}
          </span>
        </div>

        {/* Minimal Switch Pill */}
        <div
          style={{
            width: '42px',
            height: '22px',
            borderRadius: '12px',
            background: isDark ? '#1D355A' : '#E4DCC8',
            position: 'relative',
            transition: 'background 0.3s ease',
          }}
        >
          <div
            style={{
              width: '16px',
              height: '16px',
              borderRadius: '50%',
              background: isDark ? 'var(--gold-bright)' : '#FFFFFF',
              boxShadow: '0 1px 4px rgba(0,0,0,0.2)',
              position: 'absolute',
              top: '3px',
              left: isDark ? '23px' : '3px',
              transition: 'left 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          />
        </div>
      </div>
    );
  }

  // Default: 'pill' tactile switch
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: showLabel ? '8px' : '0',
      }}
    >
      <button
        onClick={toggleTheme}
        onKeyDown={handleKeyDown}
        role="switch"
        aria-checked={isDark}
        aria-label={isDark ? 'Switch to Light mode' : 'Switch to Nautical Dark mode'}
        title={isDark ? 'Currently Nautical Dark · Click for Light Mode' : 'Currently Ivory Light · Click for Nautical Dark Mode'}
        className={`theme-toggle-pill ${className}`}
        style={{
          width: '64px',
          height: '32px',
          borderRadius: 'var(--radius-full)',
          background: isDark
            ? 'linear-gradient(135deg, #09152B 0%, #152E58 100%)'
            : 'linear-gradient(135deg, #EDE5D2 0%, #F5EFE0 100%)',
          border: isDark ? '1px solid #1F3A66' : '1px solid var(--line-hairline)',
          boxShadow: isDark
            ? 'inset 0 2px 4px rgba(0,0,0,0.5), 0 0 10px rgba(229, 195, 120, 0.15)'
            : 'inset 0 1px 3px rgba(30, 26, 18, 0.08)',
          position: 'relative',
          cursor: 'pointer',
          padding: '3px',
          display: 'flex',
          alignItems: 'center',
          transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        {/* Background Icons */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 8px',
            pointerEvents: 'none',
          }}
        >
          <Sun
            size={13}
            style={{
              color: isDark ? 'rgba(178, 199, 226, 0.35)' : 'var(--gold-deep)',
              transition: 'color 0.3s ease',
            }}
          />
          <Moon
            size={13}
            style={{
              color: isDark ? 'var(--gold-bright)' : 'rgba(138, 129, 114, 0.4)',
              transition: 'color 0.3s ease',
            }}
          />
        </div>

        {/* Sliding Indicator Orb */}
        <div
          style={{
            width: '24px',
            height: '24px',
            borderRadius: '50%',
            background: isDark
              ? 'linear-gradient(135deg, #E5C378 0%, #C99B35 100%)'
              : 'linear-gradient(135deg, #FFFFFF 0%, #FFF7E3 100%)',
            boxShadow: isDark
              ? '0 2px 8px rgba(0, 0, 0, 0.5), 0 0 8px rgba(229, 195, 120, 0.4)'
              : '0 2px 6px rgba(30, 26, 18, 0.15)',
            transform: isDark ? 'translateX(32px)' : 'translateX(0px)',
            transition: 'transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), background 0.3s ease',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 2,
          }}
        >
          {isDark ? (
            <Sparkles size={11} style={{ color: '#070F1E' }} />
          ) : (
            <Sun size={12} style={{ color: 'var(--gold-deep)' }} />
          )}
        </div>
      </button>

      {showLabel && (
        <span
          style={{
            fontSize: '0.8125rem',
            color: 'var(--ink-secondary)',
            fontWeight: 500,
            userSelect: 'none',
          }}
        >
          {isDark ? 'Nautical' : 'Light'}
        </span>
      )}
    </div>
  );
};

export default ThemeToggle;
