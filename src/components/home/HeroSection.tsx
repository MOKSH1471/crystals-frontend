import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight, ShieldCheck, Gem, Compass, Sun, Award } from 'lucide-react';
import { MagneticButton } from '../common/MagneticButton';
import { GoldThread } from '../common/GoldThread';
import { GlowBadge } from '../common/GlowBadge';
import { ShinyText } from '../common/ShinyText';
import { BlurText } from '../common/BlurText';
import { FadeContent } from '../common/FadeContent';
import { LogoLoop, LogoLoopItem } from '../common/LogoLoop';

const trustItems: LogoLoopItem[] = [
  { icon: <ShieldCheck size={16} />, text: '100% Certified Natural Minerals' },
  { icon: <Sparkles size={16} />, text: 'Vedic Prana Pratishtha Consecration' },
  { icon: <Compass size={16} />, text: 'Ethically Sourced from Peru & Madagascar' },
  { icon: <Award size={16} />, text: 'Authenticity Guarantee Card Included' },
  { icon: <Gem size={16} />, text: 'Pure Silver & Brass Inlay Craftsmanship' },
  { icon: <Sun size={16} />, text: 'Sun & Moonlight Cleansed Prior to Dispatch' },
];

export const HeroSection: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="aurora-bg" style={{ position: 'relative', overflow: 'hidden', padding: '3.5rem 0 3rem' }}>
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div
          className="mobile-grid-1"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '3.5rem',
            alignItems: 'center',
          }}
        >
          {/* Left Column: Hero Copy */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
            <FadeContent direction="down" distance={16} duration={600}>
              <GlowBadge variant="gold" className="hero-badge" style={{ marginBottom: '1.25rem' }}>
                <ShinyText text="Vedic Consecrated Minerals · Authentic Origins" speed={3.5} />
              </GlowBadge>
            </FadeContent>

            <h1 className="hero-heading" style={{ marginBottom: '1.5rem', color: 'var(--ink)' }}>
              <BlurText
                text="Sacred Crystals & Pyrite Art for Divine Spaces"
                delay={45}
                duration={500}
                style={{ display: 'inline' }}
              />
            </h1>

            <FadeContent direction="up" distance={20} delay={150} duration={650}>
              <p
                style={{
                  fontSize: '1.125rem',
                  color: 'var(--ink-secondary)',
                  lineHeight: '1.75',
                  marginBottom: '2.25rem',
                  maxWidth: '540px',
                }}
              >
                Hand-finished gemstone bracelets, gold-inlaid Vastu pyrite frames, and energized pyramids — thoughtfully sourced, consecrated, and never mass-produced.
              </p>
            </FadeContent>

            {/* CTAs */}
            <FadeContent direction="up" distance={20} delay={250} duration={650}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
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
                  onClick={() => navigate('/shop?category=pyrite-frames')}
                >
                  <span>Vastu Pyrite Art</span>
                </MagneticButton>
              </div>
            </FadeContent>

            {/* Micro Trust Proof */}
            <FadeContent direction="up" distance={16} delay={350} duration={650}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1.5rem',
                  marginTop: '2.75rem',
                  paddingTop: '1.5rem',
                  borderTop: '1px solid var(--line-hairline)',
                  width: '100%',
                  maxWidth: '480px',
                  fontSize: '0.8125rem',
                  color: 'var(--stone-muted)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <ShieldCheck size={16} style={{ color: 'var(--gold-primary)' }} />
                  <span>100% Certified Crystals</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Sparkles size={16} style={{ color: 'var(--gold-primary)' }} />
                  <span>Prana Pratishtha Blessed</span>
                </div>
              </div>
            </FadeContent>
          </div>

          {/* Right Column: Hero Visual Asset Showcase */}
          <FadeContent direction="left" distance={30} delay={100} duration={800}>
            <div style={{ position: 'relative' }}>
              <div
                style={{
                  position: 'relative',
                  borderRadius: 'var(--radius-xl)',
                  overflow: 'hidden',
                  boxShadow: '0 20px 50px rgba(30, 26, 18, 0.12)',
                  border: '1px solid var(--line-hairline)',
                  background: 'var(--card-bg)',
                }}
              >
                <img
                  src="/images/gemini/Gemini_Generated_Image_7horses.png"
                  alt="Seven Horses Pyrite Frame in Luxury Gold"
                  style={{ width: '100%', height: 'auto', display: 'block', maxHeight: '520px', objectFit: 'cover' }}
                />

                {/* Floating Crystal Feature Card */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: '20px',
                    left: '20px',
                    right: '20px',
                    background: 'var(--ivory-card)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid var(--line-hairline)',
                    borderRadius: 'var(--radius-lg)',
                    padding: '1rem 1.25rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                  }}
                >
                  <div>
                    <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--gold-deep)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      Featured Vastu Art
                    </span>
                    <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', color: 'var(--ink)' }}>
                      Seven Horses Golden Pyrite Frame
                    </h4>
                  </div>
                  <button
                    onClick={() => navigate('/shop?category=pyrite-frames')}
                    className="btn btn-primary btn-sm"
                  >
                    View Art
                  </button>
                </div>
              </div>
            </div>
          </FadeContent>
        </div>
      </div>

      {/* Sacred Trust Pillars Marquee */}
      <div style={{ marginTop: '3.5rem', borderTop: '1px solid var(--line-hairline)', borderBottom: '1px solid var(--line-hairline)', padding: '1rem 0', background: 'var(--trust-marquee-bg)' }}>
        <LogoLoop items={trustItems} speed={25} />
      </div>

      {/* Signature Gold Thread Flowing to the next section */}
      <div style={{ marginTop: '2.5rem' }}>
        <GoldThread />
      </div>
    </section>
  );
};

export default HeroSection;
