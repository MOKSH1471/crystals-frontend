import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ShoppingBag,
  User as UserIcon,
  Menu,
  X,
  Sparkles,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { GoldThread } from '../common/GoldThread';
import { ThemeToggle } from '../common/ThemeToggle';

interface NavLinkItem {
  label: string;
  path: string;
  badge?: string;
}

const NAV_LINKS: NavLinkItem[] = [
  { label: 'Shop All', path: '/shop' },
  { label: 'Bracelets', path: '/shop?category=bracelets' },
  { label: 'Pyrite Frames', path: '/shop?category=pyrite-frames', badge: 'Vastu' },
  { label: 'Pyramids', path: '/shop?category=pyramids' },
  { label: 'Gem Trees', path: '/shop?category=gem-trees' },
  { label: 'Keychains', path: '/shop?category=key-chains' },
  { label: 'About Us', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export const Navbar: React.FC = () => {
  const { itemCount, openDrawer } = useCart();
  const { user } = useAuth();
  const location = useLocation();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Sliding Gold Thread underline position
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0, opacity: 0 });

  const navRef = useRef<HTMLElement | null>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  const navLinks = NAV_LINKS;

  // Helper to check if a link is active
  const isLinkActive = useCallback(
    (linkPath: string) => {
      const currentFull = location.pathname + location.search;
      if (linkPath === '/shop') {
        return location.pathname === '/shop' && (!location.search || location.search === '');
      }
      return currentFull === linkPath;
    },
    [location.pathname, location.search]
  );

  // Measure and position the Gold Thread underline
  const updateIndicator = useCallback(
    (targetIndex: number | null) => {
      if (!navRef.current) return;
      const navRect = navRef.current.getBoundingClientRect();

      let targetEl: HTMLElement | null = null;

      if (targetIndex !== null && linkRefs.current[targetIndex]) {
        targetEl = linkRefs.current[targetIndex];
      } else {
        const activeIdx = NAV_LINKS.findIndex((link) => isLinkActive(link.path));
        if (activeIdx !== -1 && linkRefs.current[activeIdx]) {
          targetEl = linkRefs.current[activeIdx];
        }
      }

      if (targetEl) {
        const linkRect = targetEl.getBoundingClientRect();
        const left = linkRect.left - navRect.left;
        const width = linkRect.width;
        setIndicatorStyle((prev) => {
          if (
            Math.abs(prev.left - left) < 0.5 &&
            Math.abs(prev.width - width) < 0.5 &&
            prev.opacity === 1
          ) {
            return prev;
          }
          return { left, width, opacity: 1 };
        });
      } else {
        setIndicatorStyle((prev) => (prev.opacity === 0 ? prev : { ...prev, opacity: 0 }));
      }
    },
    [isLinkActive]
  );

  // Update underline on route change or hover change
  useEffect(() => {
    updateIndicator(hoveredIndex);
    const timeout = setTimeout(() => updateIndicator(hoveredIndex), 60);
    return () => clearTimeout(timeout);
  }, [hoveredIndex, location.pathname, location.search, updateIndicator]);

  // Window resize handler for indicator alignment
  useEffect(() => {
    const handleResize = () => updateIndicator(hoveredIndex);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [hoveredIndex, updateIndicator]);

  // Lock body scroll when mobile menu sheet is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // Close mobile sheet on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <>
    <header
      role="banner"
      className="site-header"
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 900,
        backgroundColor: 'var(--header-bg)',
        borderBottom: '1px solid var(--line-hairline)',
        boxShadow: 'var(--shadow-subtle)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        transition: 'background-color 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease',
      }}
    >
      {/* Top Announcement Bar */}
      <div
        style={{
          background: 'var(--announcement-bg)',
          color: 'var(--gold-bright)',
          padding: '0.45rem 1rem',
          fontSize: '0.75rem',
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          textAlign: 'center',
          fontWeight: 500,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.5rem',
        }}
      >
        <Sparkles size={13} style={{ color: 'var(--gold-bright)', flexShrink: 0 }} aria-hidden="true" />
        <span>Vedic Energized Gemstones · Free Shipping Across India on Orders Above ₹999</span>
        <Sparkles size={13} style={{ color: 'var(--gold-bright)', flexShrink: 0 }} aria-hidden="true" />
      </div>

      {/* Main Nav Container */}
      <div
        className="container navbar-main-row"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '92px',
          position: 'relative',
        }}
      >
        {/* Left: Brand Logo / Wordmark */}
        <Link
          to="/"
          className="navbar-brand-link"
          aria-label="Crystals For You Home — Consecrated Crystals and Pyrite Art"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            textDecoration: 'none',
            outline: 'none',
            borderRadius: 'var(--radius-sm)',
            padding: '4px 6px',
            margin: '-4px -6px',
            cursor: 'pointer',
            flexShrink: 0,
          }}
        >
          <img
            src="/images/logo/light_logo-removebg-preview.png"
            alt="Crystals For You"
            className="brand-logo-img"
            style={{
              height: '74px',
              width: 'auto',
              display: 'block',
              objectFit: 'contain',
            }}
          />
        </Link>

        {/* Center / Right: Desktop Nav Links with Sliding Gold Thread Motif */}
        <nav
          ref={navRef}
          role="navigation"
          aria-label="Main Navigation"
          className="desktop-nav"
          onMouseLeave={() => setHoveredIndex(null)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1.25rem',
            position: 'relative',
            padding: '8px 0',
            flexShrink: 0,
          }}
        >
          {navLinks.map((link, idx) => {
            const active = isLinkActive(link.path);
            return (
              <Link
                key={link.path}
                to={link.path}
                ref={(el) => {
                  linkRefs.current[idx] = el;
                }}
                onMouseEnter={() => setHoveredIndex(idx)}
                aria-current={active ? 'page' : undefined}
                className="nav-link-item"
                style={{
                  fontSize: '0.875rem',
                  fontWeight: active ? 600 : 500,
                  color: active ? 'var(--gold-deep)' : 'var(--ink-secondary)',
                  letterSpacing: '0.02em',
                  position: 'relative',
                  padding: '6px 2px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  transition: 'color 0.2s ease',
                  borderRadius: 'var(--radius-sm)',
                  whiteSpace: 'nowrap',
                }}
              >
                <span>{link.label}</span>
                {link.badge && (
                  <span
                    style={{
                      fontSize: '0.625rem',
                      background: 'var(--gold-tint)',
                      color: 'var(--gold-deep)',
                      border: '1px solid var(--line-hairline)',
                      padding: '1px 5px',
                      borderRadius: 'var(--radius-full)',
                      fontWeight: 600,
                      letterSpacing: '0.04em',
                    }}
                  >
                    {link.badge}
                  </span>
                )}
              </Link>
            );
          })}

          {/* 2px Gold Thread Motif Sliding Underline */}
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              bottom: '2px',
              left: `${indicatorStyle.left}px`,
              width: `${indicatorStyle.width}px`,
              height: '2px',
              background: 'linear-gradient(90deg, transparent, var(--gold-bright) 30%, var(--gold-primary) 70%, transparent)',
              borderRadius: '1px',
              opacity: indicatorStyle.opacity,
              transition: 'left 0.25s cubic-bezier(0.16, 1, 0.3, 1), width 0.25s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.2s ease',
              pointerEvents: 'none',
            }}
          />
        </nav>

        {/* Far Right: Action Icons (Theme Toggle, Account, Cart Badge, Mobile Hamburger) */}
        <div className="navbar-actions" style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexShrink: 0 }}>


          {/* Theme Toggle Switch (Pill with Sun/Moon) */}
          <ThemeToggle variant="pill" />

          {/* User Account / Sign In */}
          <Link
            to={user ? '/account' : '/login'}
            className="navbar-action-btn"
            style={{
              background: 'transparent',
              color: 'var(--ink)',
              padding: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: 'var(--radius-full)',
              transition: 'background 0.2s, color 0.2s',
            }}
            aria-label={user ? `Account (${user.name})` : 'Sign In to Account'}
            title={user ? `Account (${user.name})` : 'Sign In'}
          >
            <UserIcon size={20} />
          </Link>

          {/* Shopping Cart Drawer Trigger */}
          <button
            onClick={openDrawer}
            className="navbar-cart-btn"
            style={{
              position: 'relative',
              background: 'var(--gold-tint)',
              color: 'var(--gold-deep)',
              border: '1px solid var(--line-hairline)',
              padding: '8px 14px',
              borderRadius: 'var(--radius-full)',
              display: 'flex',
              alignItems: 'center',
              gap: '7px',
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: '0.875rem',
              fontFamily: 'var(--font-mono)',
              transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
            aria-label={`Shopping Cart with ${itemCount} items`}
          >
            <ShoppingBag size={18} style={{ color: 'var(--gold-primary)' }} />
            <span>{itemCount}</span>
          </button>

          {/* Mobile Hamburger Menu Button (Keeps logo and cart visible) */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            id="mobile-nav-toggle"
            className="mobile-toggle-btn"
            style={{
              display: 'none',
              background: 'transparent',
              color: 'var(--ink)',
              padding: '8px',
              borderRadius: 'var(--radius-sm)',
              cursor: 'pointer',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            aria-label="Open navigation menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-sheet"
          >
            <Menu size={22} />
          </button>
        </div>
      </div>

      {/* Embedded CSS for Responsive Breakpoints & Focus States */}
      <style>{`
        .navbar-action-btn:hover {
          background-color: var(--gold-tint) !important;
          color: var(--gold-deep) !important;
        }
        .navbar-cart-btn:hover {
          background-color: rgba(176, 141, 66, 0.16) !important;
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(176, 141, 66, 0.15);
        }
        .nav-link-item {
          white-space: nowrap !important;
        }
        .nav-link-item:hover {
          color: var(--gold-deep) !important;
        }
        @media (max-width: 1280px) {
          .brand-subtitle {
            display: none !important;
          }
          .desktop-nav {
            gap: 0.95rem !important;
          }
          .nav-link-item {
            font-size: 0.8125rem !important;
            padding: 4px 1px !important;
          }
        }
        @media (max-width: 1140px) {
          .desktop-nav {
            gap: 0.65rem !important;
          }
          .nav-link-item {
            font-size: 0.775rem !important;
          }
        }
        @media (max-width: 1040px) {
          .desktop-nav {
            display: none !important;
          }
          #mobile-nav-toggle {
            display: inline-flex !important;
          }
        }
        @media (max-width: 480px) {
          .navbar-main-row {
            height: 70px !important;
          }
          .navbar-main-row .brand-logo-img {
            max-height: 44px !important;
          }
          .navbar-actions {
            gap: 0.35rem !important;
          }
          .navbar-cart-btn {
            padding: 6px 10px !important;
            font-size: 0.8rem !important;
          }
        }
      `}</style>
    </header>

    {/* Mobile Navigation Sheet (Rendered outside <header> so backdrop-filter doesn't trap fixed positioning) */}
    {mobileMenuOpen && (
        <>
          <div
            className="nav-sheet-backdrop open"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="false"
          />

          <div
            id="mobile-nav-sheet"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            className="nav-sheet-panel open"
          >
        {/* Mobile Sheet Header */}
        <div
          style={{
            padding: '1.25rem 1.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid var(--line-hairline)',
          }}
        >
          <img
            src="/images/logo/light_logo-removebg-preview.png"
            alt="Crystals For You"
            className="brand-logo-img"
            style={{
              height: '58px',
              width: 'auto',
              display: 'block',
              objectFit: 'contain',
            }}
          />

          <button
            onClick={() => setMobileMenuOpen(false)}
            style={{
              background: 'transparent',
              color: 'var(--ink)',
              padding: '8px',
              borderRadius: 'var(--radius-full)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            aria-label="Close menu"
          >
            <X size={22} />
          </button>
        </div>

        {/* Signature Gold Thread in Sheet */}
        <GoldThread />

        {/* Mobile Nav Links */}
        <div style={{ flex: 1, padding: '1.5rem 1.25rem', overflowY: 'auto' }}>
          <div
            style={{
              fontSize: '0.75rem',
              fontWeight: 600,
              letterSpacing: '0.1em',
              color: 'var(--stone-muted)',
              textTransform: 'uppercase',
              marginBottom: '1rem',
              paddingLeft: '0.5rem',
            }}
          >
            Sacred Collections
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            {navLinks.map((link) => {
              const active = isLinkActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={active ? 'page' : undefined}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.85rem 1rem',
                    borderRadius: 'var(--radius-md)',
                    background: active ? 'var(--gold-tint)' : 'transparent',
                    color: active ? 'var(--gold-deep)' : 'var(--ink)',
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.05rem',
                    fontWeight: active ? 600 : 400,
                    textDecoration: 'none',
                    border: active ? '1px solid var(--line-hairline)' : '1px solid transparent',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {active && <span style={{ color: 'var(--gold-primary)', fontSize: '0.875rem' }}>✦</span>}
                    <span>{link.label}</span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    {link.badge && (
                      <span
                        style={{
                          fontSize: '0.625rem',
                          background: 'var(--gold-primary)',
                          color: '#FFFFFF',
                          padding: '1px 6px',
                          borderRadius: 'var(--radius-full)',
                          fontWeight: 600,
                        }}
                      >
                        {link.badge}
                      </span>
                    )}
                    <ChevronRight size={16} style={{ color: active ? 'var(--gold-primary)' : 'var(--stone-muted)' }} />
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Account & Theme Quick Actions */}
          <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--line-hairline)' }}>
            {/* Theme Toggle in Mobile Menu */}
            <div style={{ marginBottom: '1rem' }}>
              <ThemeToggle variant="compact" />
            </div>

            <Link
              to={user ? '/account' : '/login'}
              onClick={() => setMobileMenuOpen(false)}
              className="btn btn-outline"
              style={{ width: '100%', justifyContent: 'center', marginBottom: '0.75rem' }}
            >
              <UserIcon size={18} />
              <span>{user ? `Account (${user.name})` : 'Sign In / Register'}</span>
            </Link>


          </div>
        </div>

        {/* Mobile Sheet Footer Trust Note */}
        <div
          style={{
            padding: '1.25rem 1.5rem',
            background: 'var(--ivory-raised)',
            borderTop: '1px solid var(--line-hairline)',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            fontSize: '0.75rem',
            color: 'var(--stone-muted)',
          }}
        >
          <ShieldCheck size={20} style={{ color: 'var(--gold-primary)', flexShrink: 0 }} />
          <span>100% Certified Consecrated Crystals · Express Pan-India Delivery</span>
          </div>
        </div>
      </>
    )}
    </>
  );
};

export default Navbar;
