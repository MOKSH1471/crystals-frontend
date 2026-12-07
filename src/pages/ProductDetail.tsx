import { useScrollReveal } from '../hooks/useScrollReveal';
import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ShoppingBag,
  Star,
  ShieldCheck,
  Sparkles,
  Truck,
  RotateCcw,
  ChevronRight,
  Plus,
  Minus,
} from 'lucide-react';
import DOMPurify from 'dompurify';
import { getProductBySlug, getProducts } from '../api/products.api';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { ProductGallery } from '../components/product/ProductGallery';
import { AttributesTable } from '../components/product/AttributesTable';
import { ReviewSection } from '../components/product/ReviewSection';
import { ProductCard } from '../components/product/ProductCard';
import { GlowBadge } from '../components/common/GlowBadge';
import { GoldThread } from '../components/common/GoldThread';
import { ShinyText } from '../components/common/ShinyText';
import { FadeContent } from '../components/common/FadeContent';


export const ProductDetail: React.FC = () => {
  const tabsRef = useScrollReveal({
    itemSelector: '.pdp-reveal-block',
    stagger: 0.1,
    start: 'top 85%',
    duration: 0.7,
    y: 24,
    ease: 'power2.out',
  });
  const { slug } = useParams<{ slug: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'guidance'>('description');
  const { addItem } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    let mounted = true;
    const fetchDetail = async () => {
      if (!slug) return;
      setLoading(true);
      try {
        const { data } = await getProductBySlug(slug);
        if (mounted) {
          setProduct(data.data);
          // Fetch related items from same category
          const categoryId = Array.isArray(data.data.categoryIds) && data.data.categoryIds[0]
            ? (typeof data.data.categoryIds[0] === 'object' ? (data.data.categoryIds[0] as any)._id : data.data.categoryIds[0])
            : undefined;

          if (categoryId) {
            getProducts({ category: categoryId, limit: 4 }).then((rel) => {
              if (mounted) {
                setRelatedProducts(
                  (rel.data.data || []).filter((p) => p._id !== data.data._id)
                );
              }
            });
          }
        }
      } catch {
        if (mounted) setProduct(null);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchDetail();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return () => {
      mounted = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div style={{ minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center', color: 'var(--gold-deep)' }}>
          <span style={{ fontSize: '2.5rem' }}>✧</span>
          <p style={{ marginTop: '0.75rem', fontSize: '0.9375rem' }}>Unveiling sacred crystal details...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div style={{ minHeight: '60vh', textAlign: 'center', padding: '5rem 1rem' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', marginBottom: '1rem' }}>
          Crystal Not Found
        </h2>
        <p style={{ color: 'var(--stone-muted)', marginBottom: '2rem' }}>
          The requested sacred item may have been relocated or is currently resting.
        </p>
        <button onClick={() => navigate('/shop')} className="btn btn-primary">
          Back to Sacred Shop
        </button>
      </div>
    );
  }

  const unitPrice = product.discountPrice ?? product.price;
  const isOutOfStock = product.stock <= 0;
  const isLowStock = !isOutOfStock && product.stock <= product.lowStockThreshold;

  // Render markdown/HTML description safely with DOMPurify
  const sanitizedDescription = DOMPurify.sanitize(
    product.description
      .replace(/\n\n/g, '<br/><br/>')
      .replace(/### (.*?)\n/g, '<h4 style="font-family:var(--font-display);font-size:1.15rem;margin:1.25rem 0 0.5rem;color:var(--ink);">$1</h4>')
      .replace(/- \*\*(.*?)\*\*/g, '<strong style="color:var(--gold-deep);">$1</strong>')
  );

  return (
    <main style={{ padding: '2rem 0 6rem' }}>
      <div className="container">
        {/* Breadcrumb Navigation */}
        <nav
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '0.8125rem',
            color: 'var(--stone-muted)',
            marginBottom: '2rem',
          }}
        >
          <Link to="/" style={{ color: 'var(--stone-muted)' }}>Home</Link>
          <ChevronRight size={14} />
          <Link to="/shop" style={{ color: 'var(--stone-muted)' }}>Shop</Link>
          <ChevronRight size={14} />
          <span style={{ color: 'var(--ink)', fontWeight: 500 }}>{product.name}</span>
        </nav>

        {/* 2-Column Product Grid */}
        <div
          className="mobile-grid-1"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '3.5rem',
            alignItems: 'flex-start',
            marginBottom: '5rem',
          }}
        >
          {/* Left Column: Gallery */}
          <div>
            <ProductGallery images={product.images || []} productName={product.name} />
          </div>

          {/* Right Column: Buying Details */}
          <FadeContent direction="left" distance={24} duration={650}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {/* Status & Badges */}
              {(isOutOfStock || isLowStock) && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                  {isOutOfStock ? (
                    <GlowBadge variant="clay">Out of Stock</GlowBadge>
                  ) : (
                    <GlowBadge variant="clay">Only {product.stock} pieces remaining</GlowBadge>
                  )}
                </div>
              )}


            {/* Product Title */}
            <h1
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)',
                color: 'var(--ink)',
                lineHeight: '1.2',
                fontWeight: 400,
              }}
            >
              {product.name}
            </h1>

            {/* Rating */}
            {product.ratingCount > 0 && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ display: 'flex', gap: '2px' }}>
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      size={16}
                      style={{
                        fill: s <= Math.round(product.ratingAverage) ? 'var(--gold-primary)' : 'none',
                        color: s <= Math.round(product.ratingAverage) ? 'var(--gold-primary)' : 'var(--line-hairline)',
                      }}
                    />
                  ))}
                </div>
                <span className="font-mono" style={{ fontSize: '0.875rem', fontWeight: 600 }}>{product.ratingAverage.toFixed(1)}</span>
                <span style={{ fontSize: '0.8125rem', color: 'var(--stone-muted)' }}>({product.ratingCount} reviews)</span>
              </div>
            )}

            {/* Price Row */}
            <div
              style={{
                display: 'flex',
                alignItems: 'baseline',
                gap: '12px',
                padding: '1rem 0',
                borderTop: '1px solid var(--line-hairline)',
                borderBottom: '1px solid var(--line-hairline)',
              }}
            >
              <span className="price-current" style={{ fontSize: '1.85rem', color: 'var(--gold-deep)' }}>
                ₹{(unitPrice / 100).toLocaleString('en-IN')}
              </span>
              {product.discountPrice && (
                <span className="price-mrp" style={{ fontSize: '1.15rem' }}>
                  ₹{(product.price / 100).toLocaleString('en-IN')}
                </span>
              )}
              {product.discountPercent && (
                <span className="badge badge-gold" style={{ fontSize: '0.8125rem' }}>
                  SAVE {product.discountPercent}%
                </span>
              )}
            </div>

            {/* Short Snippet */}
            {product.shortDescription && (
              <p style={{ color: 'var(--ink-secondary)', fontSize: '0.9375rem', lineHeight: '1.7' }}>
                {product.shortDescription}
              </p>
            )}

            {/* Quantity Stepper & Add to Cart */}
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginTop: '0.5rem' }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  border: '1px solid var(--line-hairline)',
                  borderRadius: 'var(--radius-full)',
                  background: 'var(--ivory-raised)',
                  padding: '4px',
                }}
              >
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1 || isOutOfStock}
                  style={{ background: 'none', padding: '8px 12px', cursor: 'pointer', color: 'var(--ink)' }}
                  aria-label="Decrease quantity"
                >
                  <Minus size={16} />
                </button>
                <span className="font-mono" style={{ fontSize: '1rem', fontWeight: 600, padding: '0 12px' }}>
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  disabled={quantity >= product.stock || isOutOfStock}
                  style={{ background: 'none', padding: '8px 12px', cursor: 'pointer', color: 'var(--ink)' }}
                  aria-label="Increase quantity"
                >
                  <Plus size={16} />
                </button>
              </div>

              <button
                onClick={() => addItem(product, quantity)}
                disabled={isOutOfStock}
                className="btn btn-primary btn-lg"
                style={{ flex: 1 }}
              >
                <ShoppingBag size={18} />
                <span>{isOutOfStock ? 'Sold Out' : 'Add to Sacred Cart'}</span>
              </button>
            </div>

            {/* Trust Assurances */}
            <div
              className="mobile-stack-1"
              style={{
                background: 'var(--ivory-raised)',
                border: '1px solid var(--line-hairline)',
                borderRadius: 'var(--radius-lg)',
                padding: '1.25rem',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '1rem',
                marginTop: '1rem',
                fontSize: '0.8125rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--ink)' }}>
                <ShieldCheck size={18} style={{ color: 'var(--gold-primary)' }} />
                <span>100% Genuine Mineral</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--ink)' }}>
                <Sparkles size={18} style={{ color: 'var(--gold-primary)' }} />
                <span>Prana Pratishtha Blessed</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--ink)' }}>
                <Truck size={18} style={{ color: 'var(--gold-primary)' }} />
                <span>Free Express Shipping &gt; ₹999</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--ink)' }}>
                <RotateCcw size={18} style={{ color: 'var(--gold-primary)' }} />
                <span>Discreet Eco Packaging</span>
              </div>
            </div>
            </div>
          </FadeContent>
        </div>


        {/* Tabbed Content: Description & Spiritual Meaning vs Specifications */}
        <div ref={tabsRef} className="pdp-reveal-block" style={{ marginBottom: '5rem' }}>
          <div style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid var(--line-hairline)', marginBottom: '2rem' }}>
            <button
              onClick={() => setActiveTab('description')}
              style={{
                background: 'none',
                padding: '0.85rem 1.5rem',
                fontFamily: 'var(--font-display)',
                fontSize: '1.15rem',
                color: activeTab === 'description' ? 'var(--gold-deep)' : 'var(--stone-muted)',
                borderBottom: activeTab === 'description' ? '2px solid var(--gold-primary)' : 'none',
                fontWeight: activeTab === 'description' ? 600 : 400,
                cursor: 'pointer',
              }}
            >
              Sacred Energy & Guidance
            </button>
            <button
              onClick={() => setActiveTab('guidance')}
              style={{
                background: 'none',
                padding: '0.85rem 1.5rem',
                fontFamily: 'var(--font-display)',
                fontSize: '1.15rem',
                color: activeTab === 'guidance' ? 'var(--gold-deep)' : 'var(--stone-muted)',
                borderBottom: activeTab === 'guidance' ? '2px solid var(--gold-primary)' : 'none',
                fontWeight: activeTab === 'guidance' ? 600 : 400,
                cursor: 'pointer',
              }}
            >
              Specifications & Material
            </button>
          </div>

          {activeTab === 'description' ? (
            <div
              style={{
                background: 'var(--card-bg)',
                border: '1px solid var(--line-hairline)',
                borderRadius: 'var(--radius-lg)',
                padding: '2.5rem',
                lineHeight: '1.8',
                color: 'var(--ink-secondary)',
                fontSize: '0.9375rem',
              }}
              dangerouslySetInnerHTML={{ __html: sanitizedDescription }}
            />
          ) : (
            <AttributesTable attributes={product.attributes} sku={product.sku} />
          )}
        </div>

        {/* Customer Reviews Section */}
        <ReviewSection productId={product._id} productName={product.name} />

        {/* Related Products Rail */}
        {relatedProducts.length > 0 && (
          <div style={{ marginTop: '5rem' }}>
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--gold-deep)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                Harmonious Pairings
              </span>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', marginTop: '0.35rem' }}>
                You May Also Feel Drawn To
              </h3>
              <GoldThread variant="center" />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
              {relatedProducts.slice(0, 3).map((rel) => (
                <ProductCard key={rel._id} product={rel} />
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
};

export default ProductDetail;
