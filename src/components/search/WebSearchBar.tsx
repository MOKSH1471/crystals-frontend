import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  X,
  ArrowRight,
  Sparkles,
  Clock,
  Trash2,
  SlidersHorizontal,
  Flame,
  CornerDownLeft,
} from 'lucide-react';
import { getProducts } from '../../api/products.api';
import { Product } from '../../types';
import { getProductPrimaryImage } from '../../utils/productImages';

export interface WebSearchBarProps {
  autoFocus?: boolean;
  onSelectProduct?: (product: Product) => void;
  showCategoryFilters?: boolean;
  placeholder?: string;
  isModalMode?: boolean;
  onClose?: () => void;
  className?: string;
}

const SEARCH_HISTORY_KEY = 'crystals_search_history';
const MAX_HISTORY_ITEMS = 6;

const CATEGORY_TABS = [
  { label: 'All Crystals', slug: '' },
  { label: 'Bracelets', slug: 'bracelets' },
  { label: 'Pyrite Frames', slug: 'pyrite-frames' },
  { label: 'Pyramids', slug: 'pyramids' },
  { label: 'Gem Trees', slug: 'gem-trees' },
  { label: 'Raw Pyrites', slug: 'raw-pyrites' },
];

const TRENDING_SEARCHES = [
  'Pyrite Vastu Frame',
  'Triple Protection Bracelet',
  '7 Chakra Gem Tree',
  'Rose Quartz Love',
  'Shri Yantra Pyramid',
  'Raw Golden Pyrite',
  'Amethyst Healing',
  'Black Tourmaline',
];

export const WebSearchBar: React.FC<WebSearchBarProps> = ({
  autoFocus = false,
  onSelectProduct,
  showCategoryFilters = true,
  placeholder = 'Search by sacred stone, chakra, or benefit (e.g., Pyrite, Love, Wealth)...',
  isModalMode = false,
  onClose,
  className = '',
}) => {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number>(-1);
  const [history, setHistory] = useState<string[]>([]);
  const [isMac, setIsMac] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const resultsContainerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  // Detect platform for modifier key (⌘ on Mac vs Ctrl on Windows/Linux)
  useEffect(() => {
    if (typeof navigator !== 'undefined') {
      setIsMac(/Mac|iPod|iPhone|iPad/.test(navigator.platform || navigator.userAgent));
    }
  }, []);

  // Load search history from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(SEARCH_HISTORY_KEY);
      if (saved) {
        setHistory(JSON.parse(saved));
      }
    } catch {
      // Ignore parsing errors
    }
  }, []);

  // Save term to search history
  const saveToHistory = useCallback((term: string) => {
    const cleanTerm = term.trim();
    if (!cleanTerm || cleanTerm.length < 2) return;

    setHistory((prev) => {
      const updated = [cleanTerm, ...prev.filter((item) => item.toLowerCase() !== cleanTerm.toLowerCase())].slice(
        0,
        MAX_HISTORY_ITEMS
      );
      try {
        localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(updated));
      } catch {
        // Storage failure fallback
      }
      return updated;
    });
  }, []);

  // Clear search history
  const clearHistory = (e: React.MouseEvent) => {
    e.stopPropagation();
    setHistory([]);
    try {
      localStorage.removeItem(SEARCH_HISTORY_KEY);
    } catch {
      // Ignore
    }
  };

  // Focus input if autoFocus is true
  useEffect(() => {
    if (autoFocus) {
      const timer = setTimeout(() => inputRef.current?.focus(), 50);
      return () => clearTimeout(timer);
    }
  }, [autoFocus]);

  // Debounced search query
  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setLoading(false);
      setSelectedIndex(-1);
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const params: any = {
          search: query.trim(),
          limit: 8,
        };
        if (selectedCategory) {
          params.category = selectedCategory;
        }
        const { data } = await getProducts(params);
        setResults(data.data || []);
        setSelectedIndex(-1);
      } catch {
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 220);

    return () => clearTimeout(timer);
  }, [query, selectedCategory]);

  const handleProductSelect = (product: Product) => {
    saveToHistory(query || product.name);
    if (onSelectProduct) {
      onSelectProduct(product);
    } else {
      if (onClose) onClose();
      navigate(`/product/${product.slug}`);
    }
  };

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (results.length > 0) {
        setSelectedIndex((prev) => (prev < results.length - 1 ? prev + 1 : 0));
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (results.length > 0) {
        setSelectedIndex((prev) => (prev > 0 ? prev - 1 : results.length - 1));
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (selectedIndex >= 0 && selectedIndex < results.length) {
        handleProductSelect(results[selectedIndex]);
      } else if (query.trim()) {
        saveToHistory(query.trim());
        if (onClose) onClose();
        navigate(`/shop?search=${encodeURIComponent(query.trim())}`);
      }
    } else if (e.key === 'Escape') {
      if (onClose) {
        onClose();
      } else {
        setQuery('');
      }
    }
  };

  return (
    <div
      className={`websearch-wrapper ${className}`}
      style={{
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--modal-bg)',
        color: 'var(--ink)',
      }}
    >
      {/* Search Input Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: isModalMode ? '1.15rem 1.5rem' : '0.85rem 1.25rem',
          borderBottom: '1px solid var(--line-hairline)',
          background: isModalMode ? 'var(--ivory-card)' : 'var(--input-bg)',
          position: 'relative',
        }}
      >
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
          <Search
            size={22}
            style={{
              color: loading ? 'var(--gold-bright)' : 'var(--gold-primary)',
              transition: 'color 0.2s ease',
              flexShrink: 0,
            }}
          />
          {loading && (
            <span
              style={{
                position: 'absolute',
                top: '-2px',
                right: '-2px',
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                background: 'var(--gold-primary)',
                boxShadow: '0 0 6px var(--gold-bright)',
                animation: 'pulse 1s infinite',
              }}
            />
          )}
        </div>

        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          aria-label="Search crystals and sacred art"
          style={{
            flex: 1,
            fontSize: isModalMode ? '1.1rem' : '0.95rem',
            color: 'var(--ink)',
            background: 'transparent',
            border: 'none',
            outline: 'none',
            fontFamily: 'var(--font-body)',
          }}
        />

        {/* Shortcut Badge / Clear Query Button */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {query ? (
            <button
              onClick={() => {
                setQuery('');
                setResults([]);
                inputRef.current?.focus();
              }}
              aria-label="Clear search input"
              style={{
                background: 'var(--ivory-raised)',
                border: '1px solid var(--line-hairline)',
                color: 'var(--stone-muted)',
                width: '24px',
                height: '24px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              <X size={14} />
            </button>
          ) : (
            <div
              className="shortcut-badge font-mono"
              style={{
                fontSize: '0.75rem',
                padding: '3px 7px',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--ivory-raised)',
                border: '1px solid var(--line-hairline)',
                color: 'var(--stone-muted)',
                userSelect: 'none',
              }}
            >
              {isMac ? '⌘K' : 'Ctrl+K'}
            </div>
          )}

          {isModalMode && onClose && (
            <button
              onClick={onClose}
              aria-label="Close search"
              style={{
                background: 'transparent',
                color: 'var(--stone-muted)',
                padding: '6px',
                borderRadius: 'var(--radius-full)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'color 0.2s ease',
              }}
            >
              <X size={20} />
            </button>
          )}
        </div>
      </div>

      {/* Category Filter Chips Bar */}
      {showCategoryFilters && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '0.75rem 1.5rem',
            borderBottom: '1px solid var(--line-hairline)',
            background: 'var(--ivory-raised)',
            overflowX: 'auto',
            scrollbarWidth: 'none',
          }}
        >
          <SlidersHorizontal size={14} style={{ color: 'var(--stone-muted)', flexShrink: 0 }} />
          <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--stone-muted)', textTransform: 'uppercase', letterSpacing: '0.04em', flexShrink: 0 }}>
            Filter:
          </span>
          {CATEGORY_TABS.map((cat) => {
            const active = selectedCategory === cat.slug;
            return (
              <button
                key={cat.slug || 'all'}
                onClick={() => setSelectedCategory(cat.slug)}
                style={{
                  fontSize: '0.75rem',
                  fontWeight: active ? 600 : 500,
                  padding: '4px 10px',
                  borderRadius: 'var(--radius-full)',
                  background: active ? 'var(--gold-primary)' : 'var(--card-bg)',
                  color: active ? '#070F1E' : 'var(--ink-secondary)',
                  border: active ? '1px solid var(--gold-primary)' : '1px solid var(--line-hairline)',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.2s ease',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                {active && <Sparkles size={11} />}
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Main Results / Suggestions Container */}
      <div
        ref={resultsContainerRef}
        style={{
          maxHeight: isModalMode ? '460px' : '380px',
          overflowY: 'auto',
          padding: '1.25rem 1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
        }}
      >
        {/* Loading Indicator */}
        {loading && results.length === 0 && (
          <div style={{ textAlign: 'center', padding: '2.5rem 1rem', color: 'var(--stone-muted)' }}>
            <Sparkles size={24} style={{ color: 'var(--gold-primary)', animation: 'spin 3s linear infinite', margin: '0 auto 0.75rem' }} />
            <p style={{ fontSize: '0.9375rem', fontFamily: 'var(--font-display)' }}>Attuning crystal resonance...</p>
          </div>
        )}

        {/* Results List */}
        {!loading && query.trim() && results.length === 0 && (
          <div style={{ textAlign: 'center', padding: '2.5rem 1.5rem', color: 'var(--stone-muted)' }}>
            <p style={{ fontSize: '1.05rem', color: 'var(--ink)', fontFamily: 'var(--font-display)', marginBottom: '0.5rem' }}>
              No consecrated crystals found for "{query}"
            </p>
            <p style={{ fontSize: '0.8125rem' }}>
              Try searching by healing benefit like <strong style={{ color: 'var(--gold-deep)' }}>Wealth</strong>, <strong style={{ color: 'var(--gold-deep)' }}>Protection</strong>, or <strong style={{ color: 'var(--gold-deep)' }}>Pyrite</strong>.
            </p>
          </div>
        )}

        {results.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--stone-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Found {results.length} Sacred Items
              </span>
              <span style={{ fontSize: '0.75rem', color: 'var(--stone-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                Use <CornerDownLeft size={12} /> to select
              </span>
            </div>

            {results.map((product, idx) => {
              const img = getProductPrimaryImage(product);
              const unitPrice = product.discountPrice ?? product.price;
              const isSelected = selectedIndex === idx;

              return (
                <div
                  key={product._id}
                  onClick={() => handleProductSelect(product)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    padding: '0.75rem 1rem',
                    borderRadius: 'var(--radius-md)',
                    cursor: 'pointer',
                    background: isSelected ? 'var(--gold-tint)' : 'var(--card-bg)',
                    border: isSelected ? '1px solid var(--gold-primary)' : '1px solid var(--line-hairline)',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={() => setSelectedIndex(idx)}
                >
                  <img
                    src={img}
                    alt={product.name}
                    style={{
                      width: '52px',
                      height: '52px',
                      borderRadius: 'var(--radius-sm)',
                      objectFit: 'cover',
                      border: '1px solid var(--line-hairline)',
                      flexShrink: 0,
                    }}
                  />

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '2px' }}>
                      <h4
                        style={{
                          fontSize: '0.9375rem',
                          fontWeight: 500,
                          color: isSelected ? 'var(--gold-deep)' : 'var(--ink)',
                          margin: 0,
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {product.name}
                      </h4>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span
                        className="font-mono"
                        style={{
                          fontSize: '0.875rem',
                          color: 'var(--gold-deep)',
                          fontWeight: 600,
                        }}
                      >
                        ₹{(unitPrice / 100).toLocaleString('en-IN')}
                      </span>
                      {product.discountPercent && (
                        <span
                          style={{
                            fontSize: '0.6875rem',
                            color: 'var(--success-sage)',
                            fontWeight: 600,
                            background: 'rgba(110, 127, 92, 0.1)',
                            padding: '1px 5px',
                            borderRadius: 'var(--radius-sm)',
                          }}
                        >
                          {product.discountPercent}% OFF
                        </span>
                      )}
                      {product.attributes?.chakra && (
                        <span style={{ fontSize: '0.75rem', color: 'var(--stone-muted)' }}>
                          · {product.attributes.chakra}
                        </span>
                      )}
                    </div>
                  </div>

                  <ArrowRight
                    size={16}
                    style={{
                      color: isSelected ? 'var(--gold-primary)' : 'var(--stone-muted)',
                      transform: isSelected ? 'translateX(3px)' : 'none',
                      transition: 'all 0.2s ease',
                      flexShrink: 0,
                    }}
                  />
                </div>
              );
            })}

            {/* View Full Catalog Link */}
            <div style={{ marginTop: '0.5rem', textAlign: 'center' }}>
              <button
                onClick={() => {
                  saveToHistory(query.trim());
                  if (onClose) onClose();
                  navigate(`/shop?search=${encodeURIComponent(query.trim())}`);
                }}
                className="btn btn-outline btn-sm"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                <span>View all search results for "{query}"</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        )}

        {/* Empty Query State: Recent History & Trending Searches */}
        {!query.trim() && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* Recent Searches */}
            {history.length > 0 && (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                  <span
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      color: 'var(--stone-muted)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                    }}
                  >
                    <Clock size={13} /> Recent Searches
                  </span>
                  <button
                    onClick={clearHistory}
                    style={{
                      background: 'none',
                      color: 'var(--stone-muted)',
                      fontSize: '0.75rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                    }}
                  >
                    <Trash2 size={12} /> Clear
                  </button>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {history.map((term) => (
                    <button
                      key={term}
                      onClick={() => setQuery(term)}
                      style={{
                        padding: '5px 12px',
                        borderRadius: 'var(--radius-full)',
                        background: 'var(--card-bg)',
                        border: '1px solid var(--line-hairline)',
                        color: 'var(--ink)',
                        fontSize: '0.8125rem',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      <Clock size={12} style={{ color: 'var(--stone-muted)' }} />
                      <span>{term}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Trending Sacred Keywords */}
            <div>
              <div style={{ marginBottom: '0.75rem' }}>
                <span
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    color: 'var(--stone-muted)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <Flame size={14} style={{ color: 'var(--alert-clay)' }} /> Popular & Trending Crystals
                </span>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {TRENDING_SEARCHES.map((term) => (
                  <button
                    key={term}
                    onClick={() => setQuery(term)}
                    className="btn btn-outline btn-sm"
                    style={{
                      borderRadius: 'var(--radius-full)',
                      padding: '5px 12px',
                      fontSize: '0.8125rem',
                    }}
                  >
                    <Sparkles size={12} style={{ color: 'var(--gold-primary)' }} />
                    <span>{term}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer Navigation Tip */}
      <div
        style={{
          padding: '0.75rem 1.5rem',
          background: 'var(--ivory-raised)',
          borderTop: '1px solid var(--line-hairline)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: '0.75rem',
          color: 'var(--stone-muted)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span><strong style={{ color: 'var(--ink)' }}>↑↓</strong> to navigate</span>
          <span><strong style={{ color: 'var(--ink)' }}>↵</strong> to select</span>
          <span><strong style={{ color: 'var(--ink)' }}>ESC</strong> to close</span>
        </div>
        <span style={{ color: 'var(--gold-deep)', fontWeight: 500 }}>✧ Consecrated Gemstones</span>
      </div>
    </div>
  );
};

export default WebSearchBar;
