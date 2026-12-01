import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { CafeProvider } from './context/CafeContext';
import { Navbar } from './components/Navbar';
import { HomePage } from './pages/HomePage';
import { CafeListPage } from './pages/CafeListPage';
import { CafeDetailPage } from './pages/CafeDetailPage';
import { CafeReviewsPage } from './pages/CafeReviewsPage';
import { FavoritesPage } from './pages/FavoritesPage';
import { SubmitCafePage } from './pages/SubmitCafePage';
import './App.css';

export function App() {
  return (
    <CafeProvider>
      <HashRouter>
        <div className="cafe-app">
          <div className="cafe-container">
            <Navbar />

            <main>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/cafes" element={<CafeListPage />} />
                <Route path="/cafes/:id" element={<CafeDetailPage />}>
                  <Route index element={<CafeReviewsPage />} />
                  <Route path="reviews" element={<CafeReviewsPage />} />
                </Route>
                <Route path="/favorites" element={<FavoritesPage />} />
                <Route path="/submit" element={<SubmitCafePage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>

            <footer className="retro-card footer-box">
              <span>© 2026 Alya Khansa Dzafira (1247050105) — Pengembangan Aplikasi Web</span>
              <span>React Router + Context API + Service Layer</span>
            </footer>
          </div>
        </div>
      </HashRouter>
    </CafeProvider>
  );
}

export default App;