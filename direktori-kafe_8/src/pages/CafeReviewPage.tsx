import { useState, type FormEvent } from 'react';
import { useOutletContext } from 'react-router-dom';
import type { Cafe } from '../types/cafe';
import { useCafes } from '../context/CafeContext';

export function CafeReviewsPage() {
  const { cafe } = useOutletContext<{ cafe: Cafe }>();
  const { addReview } = useCafes();

  const [author, setAuthor] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [formError, setFormError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (author.trim().length < 2) {
      setFormError('Nama pengulas minimal 2 karakter.');
      return;
    }
    if (comment.trim().length < 5) {
      setFormError('Komentar ulasan minimal 5 karakter.');
      return;
    }

    setFormError('');
    addReview(cafe.id, {
      author: author.trim(),
      rating,
      comment: comment.trim(),
    });
    setAuthor('');
    setRating(5);
    setComment('');
  };

  return (
    <section className="retro-window">
      <div className="window-bar">
        <span>ULASAN_PENGUNJUNG ({cafe.reviews.length})</span>
        <span>NESTED_ROUTE</span>
      </div>

      <div className="window-body review-section">
        <form onSubmit={handleSubmit} className="review-form">
          <h4>Tulis Ulasan untuk {cafe.name}</h4>
          {formError && <div className="error-banner">{formError}</div>}

          <div className="form-row-2">
            <input
              type="text"
              placeholder="Nama Kamu (misal: Alya Khansa)"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
            />
            <select value={rating} onChange={(e) => setRating(Number(e.target.value))}>
              <option value={5}>★★★★★ (5 - Sangat Cocok Nugas)</option>
              <option value={4}>★★★★☆ (4 - Nyaman)</option>
              <option value={3}>★★★☆☆ (3 - Cukup)</option>
              <option value={2}>★★☆☆☆ (2 - Kurang)</option>
              <option value={1}>★☆☆☆☆ (1 - Tidak Direkomendasikan)</option>
            </select>
          </div>

          <textarea
            rows={3}
            placeholder="Ceritakan pengalaman Wi-Fi, colokan, atau kopi di sini..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />

          <button type="submit" className="btn-primary">
            Kirim Ulasan
          </button>
        </form>

        <div className="review-list">
          {cafe.reviews.length === 0 ? (
            <p className="empty-text">Belum ada ulasan. Jadilah yang pertama mengulas kafe ini!</p>
          ) : (
            cafe.reviews.map((rev) => (
              <div key={rev.id} className="review-item">
                <div className="review-top">
                  <strong>{rev.author}</strong>
                  <span>
                    {'★'.repeat(rev.rating)} • {rev.date}
                  </span>
                </div>
                <p>{rev.comment}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}