import { NavLink } from 'react-router-dom';
import { useCafes } from '../context/CafeContext';

export function Navbar() {
  const { favorites } = useCafes();

  return (
    <header className="retro-card navbar-box">
      <div className="nav-top">
        <a href="../" className="back-btn">
          ← Kembali ke Profil
        </a>
        <span className="badge-pill">TUGAS PERTEMUAN 8 • REACT ROUTER &amp; API</span>
      </div>

      <div className="nav-main">
        <div>
          <h1>PIXELCAFE</h1>
          <p className="subtitle">Direktori Kafe &amp; Spot Nugas Mahasiswa — Alya Khansa (1247050105)</p>
        </div>

        <nav className="nav-links">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
            Beranda
          </NavLink>
          <NavLink to="/cafes" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
            Katalog Kafe
          </NavLink>
          <NavLink to="/favorites" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
            Favorit ({favorites.length})
          </NavLink>
          <NavLink to="/submit" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
            + Tambah Kafe
          </NavLink>
        </nav>
      </div>
    </header>
  );
}