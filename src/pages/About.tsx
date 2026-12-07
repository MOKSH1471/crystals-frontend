import React from 'react';
import { Sparkles, ShieldCheck, Sun, Heart, Eye } from 'lucide-react';
import { GoldThread } from '../components/common/GoldThread';
import { FadeContent } from '../components/common/FadeContent';
import { ShinyText } from '../components/common/ShinyText';
import { BlurText } from '../components/common/BlurText';

export const About: React.FC = () => {
  return (
    <main style={{ padding: '4rem 0 6rem' }}>
      <div className="container" style={{ maxWidth: '900px' }}>
        {/* Header */}
        <FadeContent direction="down" distance={20} duration={650}>
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--gold-deep)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              <ShinyText text="Sacred Heritage & Purity" speed={3.5} />
            </span>
            <h1 className="hero-heading" style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.5rem)', marginTop: '0.5rem', marginBottom: '1rem' }}>
              <BlurText text="The Story of Crystals For You" delay={45} duration={500} />
            </h1>
            <p style={{ color: 'var(--stone-muted)', fontSize: '1.1rem', maxWidth: '640px', margin: '0 auto' }}>
              Bridging timeless Vedic wisdom with genuine earth minerals to bring peace, prosperity, and protection into every living space.
            </p>
            <GoldThread variant="center" />
          </div>
        </FadeContent>

        {/* Narrative Article */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', lineHeight: '1.85', color: 'var(--ink-secondary)', fontSize: '1.025rem' }}>
          <FadeContent direction="up" distance={24} delay={100} duration={700}>
            <p>
              At <strong>Crystals For You</strong>, we believe that crystals are not mere decorative novelties — they are dense energetic matrices forged under immense tectonic pressure and geothermal heat over millions of years. Each mineral possesses a stable atomic lattice that vibrates at precise, unfluctuating frequencies.
            </p>
          </FadeContent>

          <FadeContent direction="up" distance={24} delay={200} duration={700}>
            <div
              style={{
                background: 'var(--ivory-raised)',
                border: '1px solid var(--line-hairline)',
                borderRadius: 'var(--radius-xl)',
                padding: '2.5rem',
                boxShadow: '0 10px 30px rgba(30, 26, 18, 0.04)',
              }}
            >
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem', color: 'var(--ink)', marginBottom: '1rem' }}>
                <ShinyText text="The Four Pillars of Our Sanctum" speed={4} />
              </h3>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginTop: '1.5rem' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--gold-deep)', fontWeight: 600, marginBottom: '4px' }}>
                    <ShieldCheck size={18} />
                    <span>Ethical Mine Sourcing</span>
                  </div>
                  <p style={{ fontSize: '0.875rem', color: 'var(--stone-muted)' }}>
                    Sourced straight from certified gemstone deposits in Madagascar, Peru, and Brazil.
                  </p>
                </div>

                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--gold-deep)', fontWeight: 600, marginBottom: '4px' }}>
                    <Sun size={18} />
                    <span>Prana Pratishtha</span>
                  </div>
                  <p style={{ fontSize: '0.875rem', color: 'var(--stone-muted)' }}>
                    Consecrated through sacred Vedic rituals before being wrapped for delivery.
                  </p>
                </div>

                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--gold-deep)', fontWeight: 600, marginBottom: '4px' }}>
                    <Eye size={18} />
                    <span>Vastu Shastra Alignment</span>
                  </div>
                  <p style={{ fontSize: '0.875rem', color: 'var(--stone-muted)' }}>
                    Engineered geometries that harmonize cardinal directions and eliminate stagnant doshas.
                  </p>
                </div>

                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--gold-deep)', fontWeight: 600, marginBottom: '4px' }}>
                    <Heart size={18} />
                    <span>No Synthetic Dyes</span>
                  </div>
                  <p style={{ fontSize: '0.875rem', color: 'var(--stone-muted)' }}>
                    100% natural hue and crystalline luster. Zero artificial polymer coatings.
                  </p>
                </div>
              </div>
            </div>
          </FadeContent>

          <FadeContent direction="up" distance={24} delay={300} duration={700}>
            <p>
              Whether you choose a delicate Rose Quartz bracelet to nurture inner peace, a Seven Horses Pyrite Frame to accelerate business liquidity, or a pure Selenite charging plate to purify your collection, each piece is handled with reverence from our sanctum to your home.
            </p>
          </FadeContent>
        </div>
      </div>
    </main>
  );
};

export default About;
