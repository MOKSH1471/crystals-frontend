import React, { useState, useEffect } from 'react';
import { Star, CheckCircle, MessageSquarePlus } from 'lucide-react';
import toast from 'react-hot-toast';
import { Review } from '../../types';
import { getProductReviews, submitReview } from '../../api/reviews.api';
import { useAuth } from '../../context/AuthContext';

interface ReviewSectionProps {
  productId: string;
  productName: string;
}

export const ReviewSection: React.FC<ReviewSectionProps> = ({ productId, productName }) => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [orderId, setOrderId] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    let mounted = true;
    const fetchReviews = async () => {
      try {
        const { data } = await getProductReviews(productId);
        if (mounted) setReviews(data.data || []);
      } catch {
        if (mounted) setReviews([]);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchReviews();
    return () => {
      mounted = false;
    };
  }, [productId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderId.trim()) {
      toast.error('Please enter your Delivered Order ID as proof of purchase');
      return;
    }

    setSubmitting(true);
    try {
      await submitReview(productId, {
        orderId: orderId.trim(),
        rating,
        comment: comment.trim(),
      });
      toast.success('Your review has been submitted for moderation. Thank you for your blessings!');
      setIsModalOpen(false);
      setComment('');
      setOrderId('');
    } catch (err: any) {
      const msg = err.response?.data?.error?.message || 'Failed to submit review. Ensure your order is marked Delivered.';
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ marginTop: '2rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h3 style={{ fontSize: '1.35rem', fontFamily: 'var(--font-display)', color: 'var(--ink)' }}>
            Verified Customer Experiences
          </h3>
          <p style={{ fontSize: '0.875rem', color: 'var(--stone-muted)' }}>
            Real reviews from customers who received consecrated crystals.
          </p>
        </div>

        {user && (
          <button
            onClick={() => setIsModalOpen(true)}
            className="btn btn-outline btn-sm"
          >
            <MessageSquarePlus size={16} />
            <span>Write a Review</span>
          </button>
        )}
      </div>

      {/* Reviews List */}
      {loading ? (
        <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--stone-muted)' }}>
          <span>Loading reviews...</span>
        </div>
      ) : reviews.length === 0 ? (
        <div
          style={{
            padding: '2.5rem',
            textAlign: 'center',
            background: 'var(--ivory-raised)',
            borderRadius: 'var(--radius-lg)',
            border: '1px dashed var(--line-hairline)',
          }}
        >
          <p style={{ color: 'var(--ink)', fontWeight: 500, marginBottom: '0.5rem' }}>
            Be the first to share how this sacred piece illuminates your space
          </p>
          <p style={{ color: 'var(--stone-muted)', fontSize: '0.8125rem' }}>
            Delivered orders can submit verified feedback.
          </p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
          {reviews.map((rev) => (
            <div
              key={rev._id}
              className="card"
              style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', gap: '2px' }}>
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      size={14}
                      style={{
                        fill: s <= rev.rating ? 'var(--gold-primary)' : 'none',
                        color: s <= rev.rating ? 'var(--gold-primary)' : 'var(--line-hairline)',
                      }}
                    />
                  ))}
                </div>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', color: 'var(--success-sage)', fontWeight: 500 }}>
                  <CheckCircle size={13} /> Verified Purchase
                </span>
              </div>

              {rev.comment && (
                <p style={{ fontSize: '0.875rem', color: 'var(--ink-secondary)', lineHeight: '1.6', fontStyle: 'italic' }}>
                  "{rev.comment}"
                </p>
              )}

              <div style={{ fontSize: '0.75rem', color: 'var(--stone-muted)', marginTop: 'auto', paddingTop: '0.5rem', borderTop: '1px solid var(--line-subtle)' }}>
                {typeof rev.userId === 'object' && rev.userId?.name ? rev.userId.name : 'Sacred Customer'} ·{' '}
                {new Date(rev.createdAt).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Review Submission Modal */}
      {isModalOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'var(--modal-overlay)',
            backdropFilter: 'blur(4px)',
            zIndex: 1200,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
          }}
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="card"
            style={{ width: '100%', maxWidth: '480px', padding: '2rem', background: 'var(--modal-bg)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', marginBottom: '0.5rem' }}>
              Review {productName}
            </h3>
            <p style={{ color: 'var(--stone-muted)', fontSize: '0.8125rem', marginBottom: '1.5rem' }}>
              Reviews require a delivered Order ID for verified authenticity.
            </p>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label className="input-label">Rating</label>
                <div style={{ display: 'flex', gap: '8px', cursor: 'pointer' }}>
                  {[1, 2, 3, 4, 5].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setRating(s)}
                      style={{ background: 'none', padding: '2px', cursor: 'pointer' }}
                    >
                      <Star
                        size={24}
                        style={{
                          fill: s <= rating ? 'var(--gold-primary)' : 'none',
                          color: s <= rating ? 'var(--gold-primary)' : 'var(--line-hairline)',
                        }}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="input-label">Delivered Order ID *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 6640f1a9b2c3d4e5f6789012"
                  value={orderId}
                  onChange={(e) => setOrderId(e.target.value)}
                  className="input-field"
                />
              </div>

              <div>
                <label className="input-label">Your Experience & Feedback</label>
                <textarea
                  rows={4}
                  placeholder="Describe the energy, texture, and how this crystal serves you..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="input-field"
                  style={{ resize: 'vertical' }}
                />
              </div>

              <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="btn btn-outline"
                  style={{ flex: 1 }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn btn-primary"
                  style={{ flex: 1 }}
                >
                  {submitting ? 'Submitting...' : 'Submit Review'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReviewSection;
