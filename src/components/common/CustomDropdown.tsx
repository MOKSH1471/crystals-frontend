import React, { useState, useRef, useEffect, useCallback } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import './CustomDropdown.css';

export interface DropdownOption {
  value: string;
  label: string;
  description?: string;
  icon?: React.ReactNode;
  badge?: string;
}

export interface CustomDropdownProps {
  options: DropdownOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  label?: string;
  prefixIcon?: React.ReactNode;
  variant?: 'pill' | 'form';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  menuPlacement?: 'right' | 'left' | 'full';
  disabled?: boolean;
  className?: string;
  style?: React.CSSProperties;
  ariaLabel?: string;
}

export const CustomDropdown: React.FC<CustomDropdownProps> = ({
  options,
  value,
  onChange,
  placeholder = 'Select option...',
  label,
  prefixIcon,
  variant = 'pill',
  size = 'md',
  fullWidth = false,
  menuPlacement = 'right',
  disabled = false,
  className = '',
  style,
  ariaLabel,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState<number>(-1);
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const selectedOption = options.find((opt) => opt.value === value);

  // Close when clicking outside
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleOutsideClick);
    }
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, [isOpen]);

  // Keyboard navigation
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (disabled) return;

      if (e.key === 'Escape') {
        setIsOpen(false);
        return;
      }

      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (isOpen && focusedIndex >= 0 && focusedIndex < options.length) {
          onChange(options[focusedIndex].value);
          setIsOpen(false);
        } else {
          setIsOpen((prev) => !prev);
        }
        return;
      }

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (!isOpen) {
          setIsOpen(true);
          setFocusedIndex(0);
        } else {
          setFocusedIndex((prev) => (prev < options.length - 1 ? prev + 1 : 0));
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (!isOpen) {
          setIsOpen(true);
          setFocusedIndex(options.length - 1);
        } else {
          setFocusedIndex((prev) => (prev > 0 ? prev - 1 : options.length - 1));
        }
      } else if (e.key === 'Tab') {
        setIsOpen(false);
      }
    },
    [disabled, isOpen, focusedIndex, options, onChange]
  );

  // Auto scroll focused item into view
  useEffect(() => {
    if (isOpen && focusedIndex >= 0 && listRef.current) {
      const items = listRef.current.querySelectorAll('.custom-dropdown-item');
      if (items[focusedIndex]) {
        (items[focusedIndex] as HTMLElement).scrollIntoView({ block: 'nearest' });
      }
    }
  }, [focusedIndex, isOpen]);

  const handleSelect = (val: string) => {
    onChange(val);
    setIsOpen(false);
  };

  const placementClass =
    menuPlacement === 'left'
      ? 'placement-left'
      : menuPlacement === 'full'
      ? 'placement-full'
      : '';

  return (
    <div
      ref={rootRef}
      className={`custom-dropdown-root ${fullWidth ? 'full-width' : ''} ${className}`.trim()}
      style={style}
      onKeyDown={handleKeyDown}
    >
      {label && <label className="input-label">{label}</label>}

      {/* Trigger Button */}
      <button
        type="button"
        className={`custom-dropdown-trigger variant-${variant} size-${size} ${isOpen ? 'is-open' : ''}`}
        onClick={() => !disabled && setIsOpen((prev) => !prev)}
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={ariaLabel || label || 'Select option'}
      >
        <div className="custom-dropdown-value-wrap">
          {prefixIcon && <span className="custom-dropdown-prefix-icon">{prefixIcon}</span>}
          {selectedOption?.icon && (
            <span className="custom-dropdown-prefix-icon">{selectedOption.icon}</span>
          )}
          <span className="custom-dropdown-value-text">
            {selectedOption ? selectedOption.label : placeholder}
          </span>
        </div>

        <ChevronDown size={16} className="custom-dropdown-chevron" aria-hidden="true" />
      </button>

      {/* Popover Dropdown Panel */}
      <div
        className={`custom-dropdown-menu ${placementClass} ${isOpen ? 'is-open' : ''}`}
        role="listbox"
        aria-activedescendant={
          focusedIndex >= 0 ? `dropdown-opt-${options[focusedIndex]?.value}` : undefined
        }
      >
        <ul ref={listRef} className="custom-dropdown-list">
          {options.map((opt, idx) => {
            const isSelected = opt.value === value;
            const isFocused = idx === focusedIndex;

            return (
              <li
                key={opt.value}
                id={`dropdown-opt-${opt.value}`}
                role="option"
                aria-selected={isSelected}
                className={`custom-dropdown-item ${isSelected ? 'is-selected' : ''} ${
                  isFocused ? 'is-focused' : ''
                }`}
                onClick={() => handleSelect(opt.value)}
                onMouseEnter={() => setFocusedIndex(idx)}
              >
                <div className="custom-dropdown-item-content">
                  <div className="custom-dropdown-item-label">
                    {opt.icon && <span className="custom-dropdown-prefix-icon">{opt.icon}</span>}
                    <span>{opt.label}</span>
                    {opt.badge && <span className="badge badge-gold">{opt.badge}</span>}
                  </div>
                  {opt.description && (
                    <span className="custom-dropdown-item-desc">{opt.description}</span>
                  )}
                </div>

                {isSelected && (
                  <span className="custom-dropdown-check">
                    <Check size={16} />
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default CustomDropdown;
