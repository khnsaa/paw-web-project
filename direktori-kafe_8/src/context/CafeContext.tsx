import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { Cafe, CafeReview } from '../types/cafe';
import { fetchCafesFromApi } from '../services/cafeService';

interface CafeContextValue {
  cafes: Cafe[];
  favorites: string[];
  loading: boolean;
  error: string | null;
  toggleFavorite: (cafeId: string) => void;
  addCafe: (newCafe: Omit<Cafe, 'id' | 'rating' | 'reviews'>) => string;
  addReview: (cafeId: string, review: Omit<CafeReview, 'id' | 'date'>) => void;
  reloadCafes: () => void;
}

const CafeContext = createContext<CafeContextValue | undefined>(undefined);

const FAVORITES_KEY = 'pixelcafe_fav_1247050105';
const CUSTOM_CAFES_KEY = 'pixelcafe_custom_1247050105';

export function CafeProvider({ children }: { children: ReactNode }) {
  const [cafes, setCafes] = useState<Cafe[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem(FAVORITES_KEY);
    return saved ? (JSON.parse(saved) as string[]) : ['cafe-1'];
  });

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      const apiCafes = await fetchCafesFromApi();
      const savedCustom = localStorage.getItem(CUSTOM_CAFES_KEY);
      const customCafes = savedCustom ? (JSON.parse(savedCustom) as Cafe[]) : [];
      setCafes([...customCafes, ...apiCafes]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Terjadi kesalahan saat memuat data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (cafeId: string) => {
    setFavorites((prev) =>
      prev.includes(cafeId) ? prev.filter((id) => id !== cafeId) : [...prev, cafeId]
    );
  };

  const addCafe = (newCafeData: Omit<Cafe, 'id' | 'rating' | 'reviews'>): string => {
    const newId = `cafe-${Date.now()}`;
    const created: Cafe = {
      ...newCafeData,
      id: newId,
      rating: 5.0,
      reviews: [],
    };
    setCafes((prev) => [created, ...prev]);

    const savedCustom = localStorage.getItem(CUSTOM_CAFES_KEY);
    const customCafes = savedCustom ? (JSON.parse(savedCustom) as Cafe[]) : [];
    localStorage.setItem(CUSTOM_CAFES_KEY, JSON.stringify([created, ...customCafes]));

    return newId;
  };

  const addReview = (cafeId: string, reviewData: Omit<CafeReview, 'id' | 'date'>) => {
    const newReview: CafeReview = {
      ...reviewData,
      id: `rev-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
    };

    setCafes((prev) =>
      prev.map((cafe) => {
        if (cafe.id !== cafeId) return cafe;
        const updatedReviews = [newReview, ...cafe.reviews];
        const avgRating =
          updatedReviews.reduce((acc, r) => acc + r.rating, 0) / updatedReviews.length;
        return {
          ...cafe,
          rating: Number(avgRating.toFixed(1)),
          reviews: updatedReviews,
        };
      })
    );
  };

  return (
    <CafeContext.Provider
      value={{
        cafes,
        favorites,
        loading,
        error,
        toggleFavorite,
        addCafe,
        addReview,
        reloadCafes: loadData,
      }}
    >
      {children}
    </CafeContext.Provider>
  );
}

export function useCafes() {
  const ctx = useContext(CafeContext);
  if (!ctx) throw new Error('useCafes harus digunakan di dalam CafeProvider');
  return ctx;
}