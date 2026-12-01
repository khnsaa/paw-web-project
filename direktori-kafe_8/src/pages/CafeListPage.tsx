import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useCafes } from '../context/CafeContext';
import { useDebounce } from '../hooks/useDebounce';
import { CafeCard } from '../components/CafeCard';
import { StateFeedback } from '../components/StateFeedback';
import { Pagination } from '../components/Pagination';

const ITEMS_PER_PAGE = 4;

export function CafeListPage() {
  const { cafes, loading, error, reloadCafes } = useCafes();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialQuery = searchParams.get('q') || '';
  const initialFacility = searchParams.get('facility') || 'Semua';
  const initialSort = searchParams.get('sort') || 'rating-desc';
  const currentPage = Number(searchParams.get('page') || '1');

  const [searchInput, setSearchInput] = useState(initialQuery);
  const debouncedSearch = useDebounce(searchInput, 300);

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'Semua' || value === '1') {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    if (key !== 'page') next.delete('page');
    setSearchParams(next);
  };

  const processedCafes = useMemo(() => {
    return cafes
      .filter((cafe) => {
        const keyword = debouncedSearch.toLowerCase();
        const matchText =
          cafe.name.toLowerCase().includes(keyword) ||
          cafe.area.toLowerCase().includes(keyword);
        const matchFacility =
          initialFacility === 'Semua' ||
          cafe.facilities.includes(initialFacility as (typeof cafe.facilities)[number]);
        return matchText && matchFacility;
      })
      .sort((a, b) => {
        if (initialSort === 'price-asc') return a.avgPrice - b.avgPrice;
        if (initialSort === 'price-desc') return b.avgPrice - a.avgPrice;
        return b.rating - a.rating;
      });
  }, [cafes, debouncedSearch, initialFacility, initialSort]);

  const totalPages = Math.max(1, Math.ceil(processedCafes.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedCafes = processedCafes.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  return (
    <div className="page-stack">
      <section className="retro-window">
        <div className="window-bar">
          <span>FILTER_KATALOG_KAFE.EXE</span>
          <span>[_][□][×]</span>
        </div>
        <div className="window-body filter-grid-4">
          <input
            type="text"
            placeholder="🔍 Cari nama kafe atau area (misal: Dago, Cibiru)..."
            value={searchInput}
            onChange={(e) => {
              setSearchInput(e.target.value);
              updateParam('q', e.target.value);
            }}
          />

          <select
            value={initialFacility}
            onChange={(e) => updateParam('facility', e.target.value)}
          >
            <option value="Semua">Semua Fasilitas</option>
            <option value="Wi-Fi Kencang">Wi-Fi Kencang</option>
            <option value="Banyak Colokan">Banyak Colokan</option>
            <option value="Area Outdoor">Area Outdoor</option>
            <option value="Mushola">Mushola</option>
          </select>

          <select
            value={initialSort}
            onChange={(e) => updateParam('sort', e.target.value)}
          >
            <option value="rating-desc">Urutkan: Rating Tertinggi</option>
            <option value="price-asc">Urutkan: Harga Termurah</option>
            <option value="price-desc">Urutkan: Harga Tertinggi</option>
          </select>

          <button
            type="button"
            className="btn-secondary"
            onClick={() => {
              setSearchInput('');
              setSearchParams({});
            }}
          >
            Reset Filter
          </button>
        </div>
      </section>

      {loading && <StateFeedback type="loading" message="Mengambil data kafe dari server..." />}
      {error && <StateFeedback type="error" message={error} onRetry={reloadCafes} />}

      {!loading && !error && processedCafes.length === 0 && (
        <StateFeedback
          type="empty"
          message="Tidak ada kafe yang cocok dengan kata kunci atau fasilitas pilihanmu."
        />
      )}

      {!loading && !error && processedCafes.length > 0 && (
        <>
          <div className="result-summary">
            Menampilkan {paginatedCafes.length} dari {processedCafes.length} kafe ditemukan
          </div>
          <div className="cafe-grid">
            {paginatedCafes.map((cafe) => (
              <CafeCard key={cafe.id} cafe={cafe} />
            ))}
          </div>
          <Pagination
            currentPage={safePage}
            totalPages={totalPages}
            onPageChange={(page) => updateParam('page', String(page))}
          />
        </>
      )}
    </div>
  );
}