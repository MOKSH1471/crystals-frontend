import React, { useState } from 'react';
import { ProductImage } from '../../types';
import { getResolvedProductImages, isPlaceholderUrl } from '../../utils/productImages';

interface ProductGalleryProps {
  images: ProductImage[];
  productName: string;
}

export const ProductGallery: React.FC<ProductGalleryProps> = ({ images, productName }) => {
  const [selectedIdx, setSelectedIdx] = useState(0);

  const resolved = getResolvedProductImages({ name: productName, images });
  const validImages = images.filter((img) => !isPlaceholderUrl(img?.url));
  const displayImages: ProductImage[] = validImages.length > 1 ? validImages : resolved.gallery;

  const currentImage = displayImages[selectedIdx] || displayImages[0] || { url: resolved.primary, alt: productName };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {/* Main High-Res Image with Luxury Gold Border */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          aspectRatio: '1',
          borderRadius: 'var(--radius-xl)',
          overflow: 'hidden',
          backgroundColor: 'var(--ivory-raised)',
          border: '1px solid var(--line-hairline)',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <img
          src={currentImage.url}
          alt={currentImage.alt || productName}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'opacity 0.3s ease',
          }}
        />
      </div>

      {/* Thumbnail Rail */}
      {displayImages.length > 1 && (
        <div style={{ display: 'flex', gap: '0.75rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
          {displayImages.map((img, idx) => (
            <button
              key={img._id || idx}
              onClick={() => setSelectedIdx(idx)}
              style={{
                width: '72px',
                height: '72px',
                borderRadius: 'var(--radius-md)',
                overflow: 'hidden',
                border: selectedIdx === idx ? '2px solid var(--gold-primary)' : '1px solid var(--line-hairline)',
                padding: 0,
                background: 'none',
                cursor: 'pointer',
                opacity: selectedIdx === idx ? 1 : 0.7,
                transition: 'all 0.2s',
                flexShrink: 0,
              }}
            >
              <img
                src={img.url}
                alt={img.alt || `${productName} thumbnail ${idx + 1}`}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductGallery;
