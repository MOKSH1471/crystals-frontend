import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { getProducts } from '../../api/products.api';
import { Product } from '../../types';
import { ProductCard } from '../product/ProductCard';
import { ProductCardSkeleton } from '../common/ShimmerSkeleton';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export const FeaturedRail: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const railRef = useScrollReveal({
    itemSelector: '.product-reveal-card',
    stagger: 0.1,
    start: 'top 85%',
    duration: 0.7,
    y: 24,
    ease: 'power2.out',
  });

  useEffect(() => {
    let mounted = true;
    const fetchFeatured = async () => {
      try {
        const { data } = await getProducts({ featured: true, limit: 8 });
        if (mounted) setProducts(data.data || []);
      } catch {
        if (mounted) setProducts([]);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchFeatured();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <section ref={railRef} style={{ padding: '5rem 0', background: 'var(--ivory-raised)' }}>
      <div className="container">
        {/* Section Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            marginBottom: '2.75rem',
            flexWrap: 'wrap',
            gap: '1.5rem',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--gold-deep)', fontSize: '0.8125rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.35rem' }}>
              <Sparkles size={14} />
              <span>Handpicked & Consecrated</span>
            </div>
            <h2 className="section-heading" style={{ margin: 0 }}>
              Sacred Signature Pieces
            </h2>
          </div>

          <button
            onClick={() => navigate('/shop')}
            className="btn btn-outline"
          >
            <span>View Complete Shop</span>
            <ArrowRight size={16} />
          </button>
        </div>

        {/* Products Grid with Scroll Trigger Stagger */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.75rem',
          }}
        >
          {loading ? (
            Array.from({ length: 4 }).map((_, i) => <ProductCardSkeleton key={i} />)
          ) : products.length > 0 ? (
            products.map((prod) => (
              <div key={prod._id} className="product-reveal-card">
                <ProductCard product={prod} />
              </div>
            ))
          ) : (
            <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '3rem', color: 'var(--stone-muted)' }}>
              <p>No featured products available at this moment.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default FeaturedRail;
