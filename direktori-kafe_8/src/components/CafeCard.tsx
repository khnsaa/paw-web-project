import { Link } from 'react-router-dom';
import type { Cafe } from '../types/cafe';
import { useCafes } from '../context/CafeContext';
import { FacilityBadge } from './FacilityBadge';

interface CafeCardProps {
  cafe: Cafe;
}

export function CafeCard({ cafe }: CafeCardProps) {
  const { favorites, toggleFavorite } = useCafes();
  const isFav = favorites.includes(cafe.id);

  return (
    <article className="retro-card cafe-card">
      <div className="cafe-img-wrap">
        <img src={cafe.image} alt={cafe.name} loading="lazy" />
        <span className="rating-chip">★ {cafe.rating.toFixed(1)}</span>
      </div>

      <div className="cafe-body">
        <div className="cafe-area">{cafe.area}</div>
        <h3>{cafe.name}</h3>
        <p className="cafe-desc">{cafe.description}</p>

        <div className="facility-list">
          {cafe.facilities.map((fac) => (
            <FacilityBadge key={fac} label={fac} />
          ))}
        </div>

        <div className="cafe-meta-row">
          <span>🕒 {cafe.openHours}</span>
          <strong>~Rp {cafe.avgPrice.toLocaleString('id-ID')}</strong>
        </div>

        <div className="cafe-card-actions">
          <Link to={`/cafes/${cafe.id}`} className="btn-primary">
            Detail &amp; Ulasan
          </Link>
          <button
            type="button"
            className={isFav ? 'btn-fav active' : 'btn-fav'}
            onClick={() => toggleFavorite(cafe.id)}
          >
            {isFav ? '♥ Tersimpan' : '♡ Favorit'}
          </button>
        </div>
      </div>
    </article>
  );
}