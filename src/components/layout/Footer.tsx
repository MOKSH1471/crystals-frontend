import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Sparkles, Truck, RefreshCw } from 'lucide-react';
import { GoldThread } from '../common/GoldThread';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export const Footer: React.FC = () => {
  const trustRef = useScrollReveal({
    itemSelector: '.trust-pillar-item',
    stagger: 0.1,
    start: 'top 85%',
    duration: 0.7,
    y: 24,
    ease: 'power2.out',
  });

  return (
    <footer style={{ background: 'var(--footer-bg)', color: 'var(--footer-text)', marginTop: '5rem', position: 'relative', transition: 'background-color 0.3s ease' }}>
      {/* Top Gold Vein Divider */}
      <GoldThread />

      {/* Trust Pillars Bar with Scroll Reveal */}
      <div ref={trustRef} style={{ borderBottom: '1px solid rgba(228, 220, 200, 0.12)', padding: '2.5rem 0' }}>
        <div
          className="container"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '2rem',
            textAlign: 'center',
          }}
        >
          <div className="trust-pillar-item" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.65rem' }}>
            <div style={{ color: 'var(--gold-bright)', background: 'rgba(228, 201, 122, 0.1)', padding: '12px', borderRadius: '50%' }}>
              <ShieldCheck size={26} />
            </div>
            <h4 style={{ color: '#FFFFFF', fontSize: '1rem', fontWeight: 500 }}>100% Certified Crystals</h4>
            <p style={{ color: 'var(--stone-muted)', fontSize: '0.8125rem' }}>Authentic, naturally sourced minerals with lab verification.</p>
          </div>

          <div className="trust-pillar-item" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.65rem' }}>
            <div style={{ color: 'var(--gold-bright)', background: 'rgba(228, 201, 122, 0.1)', padding: '12px', borderRadius: '50%' }}>
              <Sparkles size={26} />
            </div>
            <h4 style={{ color: '#FFFFFF', fontSize: '1rem', fontWeight: 500 }}>Vedic Energized & Blessed</h4>
            <p style={{ color: 'var(--stone-muted)', fontSize: '0.8125rem' }}>Prana Pratishtha rituals conducted before shipping.</p>
          </div>

          <div className="trust-pillar-item" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.65rem' }}>
            <div style={{ color: 'var(--gold-bright)', background: 'rgba(228, 201, 122, 0.1)', padding: '12px', borderRadius: '50%' }}>
              <Truck size={26} />
            </div>
            <h4 style={{ color: '#FFFFFF', fontSize: '1rem', fontWeight: 500 }}>Insured Express Shipping</h4>
            <p style={{ color: 'var(--stone-muted)', fontSize: '0.8125rem' }}>Free shipping pan-India on orders above ₹999.</p>
          </div>

          <div className="trust-pillar-item" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.65rem' }}>
            <div style={{ color: 'var(--gold-bright)', background: 'rgba(228, 201, 122, 0.1)', padding: '12px', borderRadius: '50%' }}>
              <RefreshCw size={26} />
            </div>
            <h4 style={{ color: '#FFFFFF', fontSize: '1rem', fontWeight: 500 }}>Handmade with Care</h4>
            <p style={{ color: 'var(--stone-muted)', fontSize: '0.8125rem' }}>Artisanal craftsmanship honoring sacred geometry.</p>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="container" style={{ padding: '4rem 1.5rem 3rem' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '3.5rem',
          }}
        >
          {/* Col 1: Brand */}
          <div>
            <div style={{ marginBottom: '1rem' }}>
              <img
                src="/images/logo/light_logo-removebg-preview.png"
                alt="Crystals For You"
                className="brand-logo-img"
                style={{
                  height: '64px',
                  width: 'auto',
                  display: 'block',
                  objectFit: 'contain',
                }}
              />
            </div>
            <p style={{ color: 'var(--stone-muted)', fontSize: '0.875rem', lineHeight: '1.7', marginBottom: '1.5rem' }}>
              Dedicated to bringing high-frequency natural crystals, gold-inlaid Vastu pyrite art, and energized spiritual decor into modern Indian homes.
            </p>
            <p style={{ fontSize: '0.8125rem', color: 'var(--gold-bright)' }}>
              Mumbai · Ahmedabad · Pan-India Delivery
            </p>
          </div>

          {/* Col 2: Categories */}
          <div>
            <h4 style={{ color: '#FFFFFF', fontSize: '1.05rem', fontWeight: 500, marginBottom: '1.25rem' }}>Sacred Collections</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.875rem' }}>
              <li><Link to="/shop?category=bracelets" style={{ color: 'var(--stone-muted)' }}>Crystal Healing Bracelets</Link></li>
              <li><Link to="/shop?category=pyrite-frames" style={{ color: 'var(--stone-muted)' }}>Vastu Pyrite Frames</Link></li>
              <li><Link to="/shop?category=pyramids" style={{ color: 'var(--stone-muted)' }}>Shri Yantra Pyramids</Link></li>
              <li><Link to="/shop?category=gem-trees" style={{ color: 'var(--stone-muted)' }}>7 Chakra Gem Trees</Link></li>
              <li><Link to="/shop?category=raw-pyrites" style={{ color: 'var(--stone-muted)' }}>Natural Rough Pyrite</Link></li>
              <li><Link to="/shop?category=key-chains" style={{ color: 'var(--stone-muted)' }}>Sacred Key Chains</Link></li>
              <li><Link to="/shop?category=anklets" style={{ color: 'var(--stone-muted)' }}>Pyrite & Crystal Anklets</Link></li>
            </ul>
          </div>

          {/* Col 3: Customer Care */}
          <div>
            <h4 style={{ color: '#FFFFFF', fontSize: '1.05rem', fontWeight: 500, marginBottom: '1.25rem' }}>Customer Care</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.875rem' }}>
              <li><Link to="/about" style={{ color: 'var(--stone-muted)' }}>About Our Heritage</Link></li>
              <li><Link to="/contact" style={{ color: 'var(--stone-muted)' }}>Contact & Consultation</Link></li>
              <li><Link to="/account" style={{ color: 'var(--stone-muted)' }}>Track Your Order</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright */}
        <div
          style={{
            borderTop: '1px solid rgba(228, 220, 200, 0.1)',
            marginTop: '3.5rem',
            paddingTop: '2rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
            fontSize: '0.8125rem',
            color: 'var(--stone-muted)',
          }}
        >
          <p>© {new Date().getFullYear()} Crystals For You. All sacred rights reserved.</p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <span>Razorpay Secured 256-bit SSL</span>
            <span>100% Genuine Gemstones</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
