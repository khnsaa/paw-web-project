import { useParams, Link, Outlet, NavLink } from 'react-router-dom';
import { useCafes } from '../context/CafeContext';
import { FacilityBadge } from '../components/FacilityBadge';
import { StateFeedback } from '../components/StateFeedback';

export function CafeDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { cafes, favorites, toggleFavorite, loading } = useCafes();

  if (loading) {
    return <StateFeedback type="loading" message="Memuat detail informasi kafe..." />;
  }

  const cafe = cafes.find((item) => item.id === id);

  if (!cafe) {
    return (
      <div className="page-stack">
        <StateFeedback type="empty" message="Data kafe dengan ID tersebut tidak ditemukan." />
        <Link to="/cafes" className="btn-primary">
          ← Kembali ke Katalog
        </Link>
      </div>
    );
  }

  const isFav = favorites.includes(cafe.id);

  return (
    <div className="page-stack">
      <div className="breadcrumb-row">
        <Link to="/cafes" className="back-btn">
          ← Kembali ke Katalog
        </Link>
      </div>

      <article className="retro-window detail-window">
        <div className="window-bar">
          <span>DETAIL_KAFE_{cafe.id.toUpperCase()}.INF</span>
          <span>★ {cafe.rating.toFixed(1)} / 5.0</span>
        </div>

        <div className="detail-layout">
          <img src={cafe.image} alt={cafe.name} className="detail-img" />

          <div className="detail-info">
            <span className="cafe-area">{cafe.area}</span>
            <h2>{cafe.name}</h2>
            <p className="detail-address">📍 {cafe.address}</p>
            <p className="detail-desc">{cafe.description}</p>

            <div className="detail-specs">
              <div>
                <strong>Jam Buka:</strong> <span>{cafe.openHours}</span>
              </div>
              <div>
                <strong>Rata-rata Harga:</strong>{' '}
                <span>Rp {cafe.avgPrice.toLocaleString('id-ID')}</span>
              </div>
            </div>

            <div className="facility-list">
              {cafe.facilities.map((fac) => (
                <FacilityBadge key={fac} label={fac} />
              ))}
            </div>

            <div className="btn-group">
              <button
                type="button"
                className={isFav ? 'btn-fav active' : 'btn-fav'}
                onClick={() => toggleFavorite(cafe.id)}
              >
                {isFav ? '♥ Tersimpan di Favorit' : '♡ Simpan ke Favorit'}
              </button>
              <NavLink
                to={`/cafes/${cafe.id}/reviews`}
                className={({ isActive }) => (isActive ? 'btn-primary' : 'btn-secondary')}
              >
                💬 Ulasan Pengunjung ({cafe.reviews.length})
              </NavLink>
            </div>
          </div>
        </div>
      </article>

      {/* Nested Route Outlet untuk /cafes/:id/reviews */}
      <Outlet context={{ cafe }} />
    </div>
  );
}