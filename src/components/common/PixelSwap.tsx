import React, { useState } from 'react';
import './PixelSwap.css';

export interface PixelSwapProps extends React.HTMLAttributes<HTMLDivElement> {
  firstContent: React.ReactNode;
  secondContent: React.ReactNode;
  trigger?: 'hover' | 'click' | 'manual';
  initialActive?: boolean;
  active?: boolean;
  onActiveChange?: (active: boolean) => void;
  aspectRatio?: string;
  className?: string;
  style?: React.CSSProperties;
}

export const PixelSwap: React.FC<PixelSwapProps> = ({
  firstContent,
  secondContent,
  trigger = 'hover',
  initialActive = false,
  active,
  onActiveChange,
  aspectRatio = '1 / 1',
  className = '',
  style,
  ...domRest
}) => {
  const [internalActive, setInternalActive] = useState(initialActive);
  const isControlled = active !== undefined;
  const isActive = isControlled ? active : internalActive;

  const handleActiveChange = (next: boolean) => {
    if (!isControlled) {
      setInternalActive(next);
    }
    onActiveChange?.(next);
  };

  const interactionHandlers = React.useMemo(() => {
    if (trigger === 'hover') {
      return {
        onMouseEnter: () => handleActiveChange(true),
        onMouseLeave: () => handleActiveChange(false),
      };
    }
    if (trigger === 'click') {
      return {
        onClick: () => handleActiveChange(!isActive),
      };
    }
    return {};
  }, [trigger, isActive]);

  return (
    <div
      className={`pixel-swap ${className}`.trim()}
      data-active={isActive}
      style={{
        aspectRatio,
        ...style,
      }}
      {...interactionHandlers}
      {...domRest}
    >
      {/* Primary Image View */}
      <div className="pixel-swap__layer pixel-swap__layer--first">
        {firstContent}
      </div>

      {/* Alternate Consecrated View */}
      <div className="pixel-swap__layer pixel-swap__layer--second">
        {secondContent}
      </div>
    </div>
  );
};

export default PixelSwap;
