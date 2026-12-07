import React from 'react';

interface ShimmerSkeletonProps {
  className?: string;
  width?: string | number;
  height?: string | number;
  borderRadius?: string | number;
}

export const ShimmerSkeleton: React.FC<ShimmerSkeletonProps> = ({
  className = '',
  width = '100%',
  height = '20px',
  borderRadius = 'var(--radius-md)',
}) => {
  return (
    <div
      className={`skeleton ${className}`}
      style={{
        width,
        height,
        borderRadius,
      }}
      aria-hidden="true"
    />
  );
};

export const ProductCardSkeleton: React.FC = () => {
  return (
    <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
      <ShimmerSkeleton height="280px" borderRadius="var(--radius-lg) var(--radius-lg) 0 0" />
      <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        <ShimmerSkeleton height="14px" width="40%" />
        <ShimmerSkeleton height="20px" width="85%" />
        <ShimmerSkeleton height="16px" width="50%" />
      </div>
    </div>
  );
};

export default ShimmerSkeleton;
