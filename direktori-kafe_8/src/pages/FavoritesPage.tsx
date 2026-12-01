import { Link } from 'react-router-dom';
import { useCafes } from '../context/CafeContext';
import { CafeCard } from '../components/CafeCard';
import { StateFeedback } from '../components/StateFeedback';

export function FavoritesPage() {
  const { cafes, favorites } = useCafes();
  const favCafes = cafes.filter((c) => favorites.includes(c.id));

  return (
    <div className="page-stack">
      <section className="section-head">
        <h2>♥ Daftar Kafe Favorit Kamu ({favCafes.length})</h2>
        <Link to="/cafes" className="btn-secondary">
          + Cari Kafe Lainnya
        </Link>
      </section>

      {favCafes.length === 0 ? (
        <StateFeedback
          type="empty"
          message="Kamu belum menyimpan kafe favorit. Klik tombol '♡ Favorit' pada kartu kafe!"
        />
      ) : (
        <div className="cafe-grid">
          {favCafes.map((cafe) => (
            <CafeCard key={cafe.id} cafe={cafe} />
          ))}
        </div>
      )}
    </div>
  );
}