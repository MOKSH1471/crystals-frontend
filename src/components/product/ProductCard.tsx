import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Star, Sparkles } from 'lucide-react';
import { Product } from '../../types';
import { useCart } from '../../context/CartContext';
import { GlowBadge } from '../common/GlowBadge';
import { SpotlightCard } from '../common/SpotlightCard';
import { PixelSwap } from '../common/PixelSwap';
import { getResolvedProductImages } from '../../utils/productImages';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addItem } = useCart();
  const [isHovered, setIsHovered] = useState(false);
  const unitPrice = product.discountPrice ?? product.price;
  const isOutOfStock = product.stock <= 0;
  const isLowStock = !isOutOfStock && product.stock <= product.lowStockThreshold;

  const { primary: primaryImage, secondary: secondaryImage, isSingleImage } = getResolvedProductImages(product);

  return (
    <SpotlightCard
      className="product-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link to={`/product/${product.slug}`} style={{ textDecoration: 'none' }}>
        {/* Image Container with PixelSwap */}
        <div className="product-card-img-wrap">
          <PixelSwap
            firstContent={
              <div style={{ width: '100%', height: '100%', position: 'relative' }}>
                <img
                  src={primaryImage}
                  alt={product.name}
                  className="product-card-img"
                  loading="lazy"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </div>
            }
            secondContent={
              <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}>
                <img
                  src={secondaryImage}
                  alt={`${product.name} alternate view`}
                  className="product-card-img"
                  loading="lazy"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                    transform: 'scale(1.06)',
                  }}
                />
                {!isSingleImage && (
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(180deg, rgba(14, 12, 8, 0.05) 0%, rgba(14, 12, 8, 0.4) 100%)',
                      display: 'flex',
                      alignItems: 'flex-end',
                      justifyContent: 'center',
                      padding: '10px',
                    }}
                  >
                    <span
                      style={{
                        background: 'var(--ivory-card)',
                        backdropFilter: 'blur(4px)',
                        color: 'var(--gold-deep)',
                        fontSize: '0.6875rem',
                        fontWeight: 700,
                        letterSpacing: '0.05em',
                        textTransform: 'uppercase',
                        padding: '3px 8px',
                        borderRadius: 'var(--radius-full)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
                      }}
                    >
                      <Sparkles size={10} style={{ color: 'var(--gold-primary)' }} />
                      Consecrated Detail
                    </span>
                  </div>
                )}
              </div>
            }
            active={!isSingleImage && isHovered}
            trigger="hover"
            aspectRatio="1 / 1"
          />


          {/* Badges Overlay (Stock alerts only) */}
          {(isOutOfStock || isLowStock) && (
            <div
              style={{
                position: 'absolute',
                top: '12px',
                left: '12px',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
                zIndex: 4,
                pointerEvents: 'none',
              }}
            >
              {isOutOfStock ? (
                <GlowBadge variant="clay">Out of stock</GlowBadge>
              ) : (
                <GlowBadge variant="clay">Only {product.stock} left</GlowBadge>
              )}
            </div>
          )}
        </div>

        {/* Content Body */}
        <div style={{ padding: '1.25rem' }}>
          {/* Rating Summary */}
          {product.ratingCount > 0 && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                marginBottom: '6px',
                fontSize: '0.75rem',
                color: 'var(--stone-muted)',
              }}
            >
              <Star size={13} style={{ fill: 'var(--gold-primary)', color: 'var(--gold-primary)' }} />
              <span className="font-mono" style={{ fontWeight: 600, color: 'var(--ink)' }}>
                {product.ratingAverage.toFixed(1)}
              </span>
              <span>({product.ratingCount})</span>
            </div>
          )}

          {/* Product Name */}
          <h3
            style={{
              fontSize: '1.05rem',
              fontWeight: 500,
              fontFamily: 'var(--font-display)',
              color: 'var(--ink)',
              lineHeight: '1.35',
              marginBottom: '0.5rem',
              minHeight: '2.7em',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {product.name}
          </h3>

          {/* Chakra or Stone subtitle if available */}
          {product.attributes?.chakra && (
            <p style={{ fontSize: '0.75rem', color: 'var(--stone-muted)', marginBottom: '0.85rem' }}>
              {product.attributes.chakra}
            </p>
          )}

          {/* Price Row */}
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginBottom: '1rem' }}>
            <span className="price-current">
              ₹{(unitPrice / 100).toLocaleString('en-IN')}
            </span>
            {product.discountPrice && (
              <span className="price-mrp">
                ₹{(product.price / 100).toLocaleString('en-IN')}
              </span>
            )}
            {product.discountPercent && (
              <span className="price-save">
                {product.discountPercent}% OFF
              </span>
            )}
          </div>
        </div>
      </Link>

      {/* Quick Add To Cart Button */}
      <div style={{ padding: '0 1.25rem 1.25rem', marginTop: '-0.25rem' }}>
        <button
          onClick={(e) => {
            e.preventDefault();
            addItem(product, 1);
          }}
          disabled={isOutOfStock}
          className="btn btn-outline"
          style={{ width: '100%', padding: '0.65rem 1rem', fontSize: '0.875rem' }}
        >
          <ShoppingBag size={15} />
          <span>{isOutOfStock ? 'Sold Out' : 'Add to Sacred Cart'}</span>
        </button>
      </div>
    </SpotlightCard>
  );
};

export default ProductCard;
