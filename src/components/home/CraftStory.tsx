import React from 'react';
import { Sun, Eye } from 'lucide-react';
import { CountUp } from '../common/CountUp';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { ShinyText } from '../common/ShinyText';

export const CraftStory: React.FC = () => {
  const sectionRef = useScrollReveal({
    itemSelector: '.story-reveal-block',
    stagger: 0.12,
    start: 'top 85%',
    duration: 0.75,
    y: 24,
    ease: 'power2.out',
  });

  return (
    <section ref={sectionRef} style={{ padding: '6rem 0', background: 'var(--ivory-card)', borderTop: '1px solid var(--line-hairline)', borderBottom: '1px solid var(--line-hairline)' }}>
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '4rem',
            alignItems: 'center',
          }}
        >
          {/* Left: Editorial Story */}
          <div className="story-reveal-block">
            <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--gold-deep)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              <ShinyText text="Sacred Heritage & Purity" speed={3.5} />
            </span>
            <h2 className="section-heading" style={{ marginTop: '0.5rem', marginBottom: '1.25rem' }}>
              Minerals Formed over Millennia. <span className="italic-accent">Blessed for Today.</span>
            </h2>

            <p style={{ color: 'var(--ink-secondary)', fontSize: '1rem', lineHeight: '1.8', marginBottom: '1.5rem' }}>
              Unlike synthetic lab-grown stones or dyed glass replicas flooding online marketplaces, every crystal at Crystals For You is ethically extracted from earth veins in Madagascar, Peru, and the Himalayas.
            </p>
            <p style={{ color: 'var(--stone-muted)', fontSize: '0.9375rem', lineHeight: '1.8', marginBottom: '2rem' }}>
              Before any sacred bracelet, pyrite frame, or orgonite pyramid leaves our sanctum, it undergoes purification with natural Himalayan rock salt, sun/moon charging, and Vedic Prana Pratishtha mantras to activate its latent frequency.
            </p>

            {/* 3 Pillars */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                <div style={{ color: 'var(--gold-primary)', background: 'var(--gold-tint)', padding: '8px', borderRadius: '50%' }}>
                  <Sun size={18} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--ink)' }}>Sun & Moonlight Cleansed</h4>
                  <p style={{ fontSize: '0.75rem', color: 'var(--stone-muted)' }}>Purged of stagnant transport frequencies.</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                <div style={{ color: 'var(--gold-primary)', background: 'var(--gold-tint)', padding: '8px', borderRadius: '50%' }}>
                  <Eye size={18} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--ink)' }}>Chakra Resonance</h4>
                  <p style={{ fontSize: '0.75rem', color: 'var(--stone-muted)' }}>Calibrated to specific energy vortexes.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Stats Counter Box in Antique Gold Panel */}
          <div
            className="story-reveal-block"
            style={{
              background: 'var(--ivory-base)',
              border: '1px solid var(--line-hairline)',
              borderRadius: 'var(--radius-xl)',
              padding: '3rem 2.5rem',
              boxShadow: 'var(--shadow-subtle)',
              display: 'flex',
              flexDirection: 'column',
              gap: '2.5rem',
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                <CountUp end={100} suffix="%" className="hero-heading" style={{ fontSize: '3rem', color: 'var(--gold-deep)' }} />
              </div>
              <h4 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--ink)', marginTop: '4px' }}>Untreated & Natural Minerals</h4>
              <p style={{ fontSize: '0.8125rem', color: 'var(--stone-muted)' }}>Zero artificial dyes, chemical glazes, or compressed dust.</p>
            </div>

            <div style={{ borderTop: '1px solid var(--line-subtle)', paddingTop: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                <CountUp end={27} suffix="+" className="hero-heading" style={{ fontSize: '3rem', color: 'var(--gold-deep)' }} />
              </div>
              <h4 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--ink)', marginTop: '4px' }}>Vedic Consecrated Geometries</h4>
              <p style={{ fontSize: '0.8125rem', color: 'var(--stone-muted)' }}>Frames, Pyramids, Trees, and Sacred Bracelets.</p>
            </div>

            <div style={{ borderTop: '1px solid var(--line-subtle)', paddingTop: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                <CountUp end={5000} suffix="+" className="hero-heading" style={{ fontSize: '3rem', color: 'var(--gold-deep)' }} />
              </div>
              <h4 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--ink)', marginTop: '4px' }}>Sanctified Homes Pan-India</h4>
              <p style={{ fontSize: '0.8125rem', color: 'var(--stone-muted)' }}>Shipped safely with insured express packaging.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CraftStory;
