import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageCircle, HelpCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { GoldThread } from '../components/common/GoldThread';
import { FadeContent } from '../components/common/FadeContent';
import { ShinyText } from '../components/common/ShinyText';
import { BlurText } from '../components/common/BlurText';
import { CustomDropdown, DropdownOption } from '../components/common/CustomDropdown';

const INQUIRY_OPTIONS: DropdownOption[] = [
  { value: 'Crystal Recommendation', label: 'Crystal & Chakra Recommendation', description: 'Personalized guidance based on your birth chart or intention' },
  { value: 'Custom Vastu Frame', label: 'Custom Pyrite Vastu Frame', description: 'Bespoke dimensions, consecrated for your home or office' },
  { value: 'Order Tracking', label: 'Existing Order Support', description: 'Assistance with dispatch, tracking, or delivery' },
  { value: 'Bulk / Gifting', label: 'Corporate & Wedding Sacred Gifting', description: 'Blessed bulk gift hampers with authenticity guarantee' },
];

export const Contact: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [queryType, setQueryType] = useState('Crystal Recommendation');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const getMailData = () => {
    const recipient = 'info.crystal4u@gmail.com';
    const subject = `[${queryType}] Inquiry from ${name.trim()}`;
    const body = `Namaste crystal4U Team,\n\nNature of Inquiry: ${queryType}\nSender Name: ${name.trim()}\nSender Email: ${email.trim()}\n\nMessage:\n${message.trim()}\n\n---\nSent via crystal4U Contact & Consultation Form`;
    
    const encodedSubject = encodeURIComponent(subject);
    const encodedBody = encodeURIComponent(body);

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${recipient}&su=${encodedSubject}&body=${encodedBody}`;
    const mailtoUrl = `mailto:${recipient}?subject=${encodedSubject}&body=${encodedBody}`;

    return { recipient, subject, body, gmailUrl, mailtoUrl };
  };

  const handleOpenGmail = () => {
    const { gmailUrl } = getMailData();
    window.open(gmailUrl, '_blank', 'noopener,noreferrer');
  };

  const handleOpenMailApp = () => {
    const { mailtoUrl } = getMailData();
    const link = document.createElement('a');
    link.href = mailtoUrl;
    link.target = '_self';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      toast.error('Please complete all message fields');
      return;
    }

    const { gmailUrl } = getMailData();
    
    // Open Gmail composer directly in a new tab (works reliably in all browsers)
    const newWindow = window.open(gmailUrl, '_blank', 'noopener,noreferrer');
    
    // If pop-up blocked or user prefers mail client, also trigger mailto
    if (!newWindow || newWindow.closed || typeof newWindow.closed === 'undefined') {
      handleOpenMailApp();
    }

    toast.success('Directing to your email draft for info.crystal4u@gmail.com');
    setSubmitted(true);
  };

  return (
    <main style={{ padding: '4rem 0 6rem' }}>
      <div className="container" style={{ maxWidth: '1000px' }}>
        {/* Header */}
        <FadeContent direction="down" distance={20} duration={650}>
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--gold-deep)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              <ShinyText text="Sacred Consultation" speed={3.5} />
            </span>
            <h1 className="hero-heading" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginTop: '0.5rem', marginBottom: '1rem' }}>
              <BlurText text="Connect with Our Sanctuary" delay={45} duration={500} />
            </h1>
            <p style={{ color: 'var(--stone-muted)', fontSize: '1rem', maxWidth: '580px', margin: '0 auto' }}>
              Need guidance selecting a gemstone for your astrological chart, or looking for custom corporate Vastu frames? We are here to serve.
            </p>
            <GoldThread variant="center" />
          </div>
        </FadeContent>

        <div
          className="mobile-grid-1"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '3rem',
            alignItems: 'flex-start',
          }}
        >
          {/* Left Column: Direct Contact Info */}
          <FadeContent direction="right" distance={30} delay={100} duration={700}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div className="card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem' }}>
                  <ShinyText text="Direct Inquiries" speed={4} />
                </h3>

                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <div style={{ color: 'var(--gold-primary)', background: 'var(--gold-tint)', padding: '10px', borderRadius: '50%' }}>
                    <Mail size={20} />
                  </div>
                  <div>
                    <strong style={{ display: 'block', fontSize: '0.9375rem', color: 'var(--ink)' }}>Email Support</strong>
                    <a href="mailto:info.crystal4u@gmail.com" style={{ fontSize: '0.875rem', color: 'var(--stone-muted)', textDecoration: 'none' }}>
                      info.crystal4u@gmail.com
                    </a>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <div style={{ color: 'var(--gold-primary)', background: 'var(--gold-tint)', padding: '10px', borderRadius: '50%' }}>
                    <Phone size={20} />
                  </div>
                  <div>
                    <strong style={{ display: 'block', fontSize: '0.9375rem', color: 'var(--ink)' }}>Phone & WhatsApp</strong>
                    <span style={{ fontSize: '0.875rem', color: 'var(--stone-muted)' }}>+91 7596 810 148 (Mon - Sat, 10am - 7pm)</span>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <div style={{ color: 'var(--gold-primary)', background: 'var(--gold-tint)', padding: '10px', borderRadius: '50%' }}>
                    <MapPin size={20} />
                  </div>
                  <div>
                    <strong style={{ display: 'block', fontSize: '0.9375rem', color: 'var(--ink)' }}>Sanctum Studio</strong>
                    <span style={{ fontSize: '0.875rem', color: 'var(--stone-muted)' }}>FLAT No.4, Daga House, VINAY BHAWAN, DagaHouse 2nd Floor, 36/1, Jatindas Rd, Kolkata, West Bengal 700029</span>
                  </div>
                </div>
              </div>
            </div>
          </FadeContent>

          {/* Right Column: Contact Form */}
          <FadeContent direction="left" distance={30} delay={150} duration={700}>
            <div className="card" style={{ padding: '2.5rem', background: 'var(--card-bg)' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', marginBottom: '1.5rem' }}>
                Send a Sacred Message
              </h3>

              {submitted ? (
                <div style={{ textAlign: 'center', padding: '2rem 0' }}>
                  <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'var(--gold-tint)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem', color: 'var(--gold-primary)' }}>
                    <MessageCircle size={28} />
                  </div>
                  <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', marginBottom: '0.5rem' }}>Inquiry Drafted</h4>
                  <p style={{ color: 'var(--stone-muted)', fontSize: '0.875rem', marginBottom: '1.5rem', lineHeight: '1.6' }}>
                    An email addressed to <strong>info.crystal4u@gmail.com</strong> with your inquiry details was prepared. If your email application did not open automatically, you can send it manually.
                  </p>
                  <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      onClick={handleOpenGmail}
                      className="btn btn-primary btn-sm"
                    >
                      <Mail size={15} />
                      <span>Open in Gmail</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleOpenMailApp}
                      className="btn btn-secondary btn-sm"
                    >
                      <Send size={15} />
                      <span>Default Mail App</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setMessage('');
                      }}
                      className="btn btn-outline btn-sm"
                    >
                      <span>New Inquiry</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <div>
                    <label className="input-label">Your Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="Moksh Desai"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="input-field"
                    />
                  </div>

                  <div>
                    <label className="input-label">Your Email *</label>
                    <input
                      type="email"
                      required
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="input-field"
                    />
                  </div>

                  <div>
                    <CustomDropdown
                      label="Nature of Inquiry"
                      value={queryType}
                      onChange={setQueryType}
                      options={INQUIRY_OPTIONS}
                      variant="form"
                      fullWidth
                      menuPlacement="full"
                      prefixIcon={<HelpCircle size={16} />}
                    />
                  </div>

                  <div>
                    <label className="input-label">Your Message *</label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Tell us what energy, intention, or room you are looking to illuminate..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="input-field"
                      style={{ resize: 'vertical' }}
                    />
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.85rem' }}>
                    <Send size={16} />
                    <span>Send Inquiry</span>
                  </button>
                </form>
              )}
            </div>
          </FadeContent>
        </div>
      </div>
    </main>
  );
};

export default Contact;
