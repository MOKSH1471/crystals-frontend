import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight, Compass } from 'lucide-react';
import { ScrollExpand } from '../common/ScrollExpand';
import { MagneticButton } from '../common/MagneticButton';
import { GlowBadge } from '../common/GlowBadge';

export const ImmersiveShowcase: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section style={{ position: 'relative', background: '#0E0C08' }}>
      <ScrollExpand
        src="/images/gemini/shri yantra.png"
        alt="Sacred Consecrated Shri Yantra Golden Geometry"
        title="Awaken Divine Prosperity"
        scrollHint="Scroll to expand sanctum ↓"
        useWindowScroll={true}
        startWidth={48}
        startHeight={64}
        startRadius={28}
        endRadius={0}
        mediaZoom={1.3}
        scrollDistance={1.4}
        holdDistance={0.4}
        smoothing={0.12}
        overlayScrim={0.72}
      >
        <div
          style={{
            maxWidth: '740px',
            margin: '0 auto',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1.5rem',
            color: '#FFFFFF',
          }}
        >
          <GlowBadge
            variant="gold"
            style={{
              borderColor: 'rgba(228, 201, 122, 0.5)',
              background: 'rgba(20, 18, 14, 0.85)',
              backdropFilter: 'blur(8px)',
              color: '#FFFFFF',
            }}
          >
            <Sparkles size={14} style={{ color: 'var(--gold-light)' }} />
            <span style={{ color: '#FFFFFF', fontWeight: 600 }}>Vedic Consecration & Pure Prana</span>
          </GlowBadge>

          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.1rem, 4.2vw, 3.6rem)',
              fontWeight: 700,
              lineHeight: 1.18,
              letterSpacing: '-0.02em',
              color: '#FFFFFF',
              textShadow: '0 4px 28px rgba(0, 0, 0, 0.95), 0 2px 10px rgba(0, 0, 0, 0.9)',
              margin: 0,
              textAlign: 'center',
            }}
          >
            Sacred Minerals Formed over Millennia.{' '}
            <span style={{ fontStyle: 'italic', color: '#F7E7A9', textShadow: '0 0 25px rgba(228, 201, 122, 0.4)' }}>
              Blessed for Your Sanctum.
            </span>
          </h2>

          <p
            style={{
              fontSize: 'clamp(1.05rem, 1.35vw, 1.25rem)',
              lineHeight: 1.75,
              color: '#FFFFFF',
              textShadow: '0 2px 16px rgba(0, 0, 0, 0.95)',
              maxWidth: '620px',
              margin: 0,
              textAlign: 'center',
              fontWeight: 400,
            }}
          >
            Ethically extracted pure minerals from Madagascar, Peru, and the Himalayas — charged with rock salt, celestial alignments, and authentic Vedic mantras.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center', marginTop: '0.5rem' }}>
            <MagneticButton
              variant="primary"
              size="lg"
              onClick={() => navigate('/shop')}
            >
              <span>Explore Sacred Collection</span>
              <ArrowRight size={18} />
            </MagneticButton>

            <MagneticButton
              variant="outline"
              size="lg"
              onClick={() => navigate('/about')}
              style={{ borderColor: 'rgba(255, 255, 255, 0.3)', color: '#FFFFFF' }}
            >
              <Compass size={18} />
              <span>Our Consecration Story</span>
            </MagneticButton>
          </div>
        </div>
      </ScrollExpand>
    </section>
  );
};

export default ImmersiveShowcase;
