import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Sparkles, SlidersHorizontal, X, ArrowUpDown } from 'lucide-react';
import { getProducts, getCategories } from '../api/products.api';
import { Product, Category } from '../types';
import { ProductCard } from '../components/product/ProductCard';
import { ProductCardSkeleton } from '../components/common/ShimmerSkeleton';
import { GoldThread } from '../components/common/GoldThread';
import { FadeContent } from '../components/common/FadeContent';
import { ShinyText } from '../components/common/ShinyText';
import { CustomDropdown, DropdownOption } from '../components/common/CustomDropdown';

const SORT_OPTIONS: DropdownOption[] = [
  { value: 'featured', label: 'Featured Curations', description: 'Handpicked consecrated pieces' },
  { value: 'newest', label: 'Newest Additions', description: 'Freshly arrived sacred artifacts' },
  { value: 'price_asc', label: 'Price: Low to High', description: 'Accessible treasures first' },
  { value: 'price_desc', label: 'Price: High to Low', description: 'Masterpiece creations first' },
  { value: 'rating', label: 'Highest Rated', description: 'Loved by verified devotees' },
];

const CATEGORY_TITLES: Record<string, string> = {
  bracelets: 'Crystal Healing Bracelets',
  'pyrite-frames': 'Vastu Pyrite Frames',
  pyramids: 'Shri Yantra Pyramids',
  'gem-trees': '7 Chakra Gem Trees',
  'raw-pyrites': 'Raw Pyrite Clusters',
  'key-chains': 'Sacred Key Chains',
  anklets: 'Pyrite & Crystal Anklets',
};

export const Shop: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalCount, setTotalCount] = useState(0);

  const selectedCategorySlug = searchParams.get('category') || '';
  const selectedSort = searchParams.get('sort') || 'featured';
  const searchQuery = searchParams.get('search') || '';

  // Fetch Categories once
  useEffect(() => {
    let mounted = true;
    getCategories()
      .then((res) => {
        if (mounted) setCategories(res.data.data || []);
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  // Fetch Products whenever filters change
  const fetchProductList = useCallback(async () => {
    setLoading(true);
    try {
      // Find category ID if a slug is selected
      let categoryId: string | undefined;
      if (selectedCategorySlug && categories.length > 0) {
        const found = categories.find((c) => c.slug === selectedCategorySlug);
        if (found) categoryId = found._id;
      }

      const params: any = {
        limit: 50,
      };

      if (categoryId) {
        params.category = categoryId;
      } else if (selectedCategorySlug) {
        params.category = selectedCategorySlug;
      }
      if (searchQuery) params.search = searchQuery;

      if (selectedSort === 'price_asc') params.sort = 'price_asc';
      else if (selectedSort === 'price_desc') params.sort = 'price_desc';
      else if (selectedSort === 'rating') params.sort = 'rating';
      else if (selectedSort === 'newest') params.sort = 'newest';

      const { data } = await getProducts(params);
      setProducts(data.data || []);
      setTotalCount(data.pagination?.total || data.data?.length || 0);
    } catch {
      setProducts([]);
      setTotalCount(0);
    } finally {
      setLoading(false);
    }
  }, [selectedCategorySlug, selectedSort, searchQuery, categories]);

  useEffect(() => {
    fetchProductList();
  }, [fetchProductList]);

  const setCategoryFilter = (slug: string) => {
    const next = new URLSearchParams(searchParams);
    if (slug) {
      next.set('category', slug);
    } else {
      next.delete('category');
    }
    setSearchParams(next);
  };

  const setSortFilter = (sortValue: string) => {
    const next = new URLSearchParams(searchParams);
    if (sortValue && sortValue !== 'featured') {
      next.set('sort', sortValue);
    } else {
      next.delete('sort');
    }
    setSearchParams(next);
  };

  const clearAllFilters = () => {
    setSearchParams(new URLSearchParams());
  };

  const currentCategoryTitle = selectedCategorySlug
    ? categories.find((c) => c.slug === selectedCategorySlug)?.name ||
      CATEGORY_TITLES[selectedCategorySlug] ||
      'Sacred Collection'
    : 'All Blessed Crystals & Pyrite Art';

  return (
    <main style={{ padding: '3rem 0 6rem' }}>
      <div className="container">
        {/* Page Header */}
        <FadeContent direction="down" distance={16} duration={600}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--gold-deep)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              <ShinyText text="Sacred Catalog" speed={3.5} />
            </span>
            <h1
              className="hero-heading"
              style={{
                fontSize: 'clamp(2rem, 4vw, 3.25rem)',
                marginTop: '0.5rem',
                marginBottom: '0.75rem',
                transition: 'opacity 0.2s ease',
              }}
            >
              {currentCategoryTitle}
            </h1>
            <p style={{ color: 'var(--stone-muted)', fontSize: '1rem', maxWidth: '600px', margin: '0 auto' }}>
              Natural minerals, Vastu energy frames, and wearable talismans cleansed and energized for your spiritual journey.
            </p>
            <GoldThread variant="center" />
          </div>
        </FadeContent>


        {/* Filter Bar & Sort Controls */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1.25rem',
            marginBottom: '2.5rem',
            background: 'var(--card-bg)',
            padding: '1.25rem 1.5rem',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--line-hairline)',
            boxShadow: 'var(--shadow-subtle)',
          }}
        >
          {/* Category Filter Pills (Horizontal Scroll) */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }}>
            <button
              onClick={() => setCategoryFilter('')}
              className={`btn btn-sm ${!selectedCategorySlug ? 'btn-primary' : 'btn-outline'}`}
              style={{ flexShrink: 0 }}
            >
              All Pieces ({totalCount})
            </button>
            {categories.map((cat) => {
              const isSelected = selectedCategorySlug === cat.slug;
              return (
                <button
                  key={cat._id}
                  onClick={() => setCategoryFilter(cat.slug)}
                  className={`btn btn-sm ${isSelected ? 'btn-primary' : 'btn-outline'}`}
                  style={{ flexShrink: 0 }}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>

          {/* Bottom Row: Active Search / Sort Options */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', paddingTop: '0.75rem', borderTop: '1px solid var(--line-subtle)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.875rem', color: 'var(--stone-muted)' }}>
              <span>Showing {products.length} of {totalCount} authentic pieces</span>
              {(selectedCategorySlug || searchQuery) && (
                <button
                  onClick={clearAllFilters}
                  style={{ background: 'none', color: 'var(--alert-clay)', fontSize: '0.75rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '2px', cursor: 'pointer' }}
                >
                  <X size={14} /> Clear filters
                </button>
              )}
            </div>

            {/* Sort Selector */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '0.8125rem', color: 'var(--ink-secondary)', fontWeight: 500 }}>
                Sort:
              </span>
              <CustomDropdown
                value={selectedSort}
                onChange={setSortFilter}
                options={SORT_OPTIONS}
                variant="pill"
                size="sm"
                prefixIcon={<ArrowUpDown size={14} />}
                menuPlacement="right"
                ariaLabel="Sort products"
              />
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div
          className="mobile-shop-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '2rem',
          }}
        >
          {loading ? (
            Array.from({ length: 8 }).map((_, i) => <ProductCardSkeleton key={i} />)
          ) : products.length > 0 ? (
            products.map((product) => <ProductCard key={product._id} product={product} />)
          ) : (
            <div
              style={{
                gridColumn: '1/-1',
                textAlign: 'center',
                padding: '5rem 1rem',
                background: 'var(--card-bg)',
                borderRadius: 'var(--radius-xl)',
                border: '1px dashed var(--line-hairline)',
              }}
            >
              <div style={{ width: '54px', height: '54px', borderRadius: '50%', background: 'var(--gold-tint)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem', color: 'var(--gold-primary)' }}>
                <Sparkles size={24} />
              </div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', marginBottom: '0.5rem' }}>
                No Sacred Pieces Found
              </h3>
              <p style={{ color: 'var(--stone-muted)', fontSize: '0.875rem', marginBottom: '1.5rem' }}>
                Try selecting another category or resetting your search filters.
              </p>
              <button onClick={clearAllFilters} className="btn btn-primary">
                View All Crystals
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default Shop;
