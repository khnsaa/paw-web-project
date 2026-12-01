import { Link } from 'react-router-dom';
import { useCafes } from '../context/CafeContext';
import { CafeCard } from '../components/CafeCard';
import { StateFeedback } from '../components/StateFeedback';

export function HomePage() {
  const { cafes, favorites, loading, error, reloadCafes } = useCafes();
  const topCafes = [...cafes].sort((a, b) => b.rating - a.rating).slice(0, 3);

  return (
    <div className="page-stack">
      <section className="retro-window hero-window">
        <div className="window-bar">
          <span>WELCOME_PIXELCAFE.EXE</span>
          <span>[_][□][×]</span>
        </div>
        <div className="window-body hero-body">
          <h2>Temukan Spot Nugas &amp; Ngopi Terbaik di Bandung</h2>
          <p>
            Katalog kafe pilihan mahasiswa lengkap dengan informasi kecepatan Wi-Fi,
            ketersediaan stopkontak, estimasi harga menu, dan ulasan pengunjung.
          </p>
          <div className="hero-stats">
            <span className="stat-chip">☕ {cafes.length} Kafe Terdaftar</span>
            <span className="stat-chip">♥ {favorites.length} Kafe Favorit</span>
            <span className="stat-chip">⚡ Filter Fasilitas Lengkap</span>
          </div>
          <div className="btn-group">
            <Link to="/cafes" className="btn-primary">
              Jelajahi Semua Kafe →
            </Link>
            <Link to="/submit" className="btn-secondary">
              + Rekomendasikan Kafe
            </Link>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="section-head">
          <h3>★ Rekomendasi Rating Tertinggi</h3>
          <Link to="/cafes" className="text-link">
            Lihat Semua ({cafes.length}) →
          </Link>
        </div>

        {loading && <StateFeedback type="loading" message="Memuat rekomendasi kafe..." />}
        {error && <StateFeedback type="error" message={error} onRetry={reloadCafes} />}
        {!loading && !error && (
          <div className="cafe-grid">
            {topCafes.map((cafe) => (
              <CafeCard key={cafe.id} cafe={cafe} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}