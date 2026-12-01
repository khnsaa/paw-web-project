interface NavbarProps {
  studentName: string;
  studentNim: string;
  totalTransactions: number;
}

export function Navbar({ studentName, studentNim, totalTransactions }: NavbarProps) {
  return (
    <header className="retro-card navbar-box">
      <div className="nav-top">
        <a href="../" className="back-btn">
          ← Kembali ke Profil
        </a>
        <span className="badge-pill">TUGAS PERTEMUAN 7 • COMPONENT-BASED UI</span>
      </div>
      <div className="nav-main">
        <div>
          <h1>PIXELWALLET</h1>
          <p className="subtitle">Aplikasi Pencatat Keuangan Mahasiswa</p>
        </div>
        <div className="student-badge">
          <strong>{studentName}</strong>
          <span>NIM: {studentNim} • {totalTransactions} Transaksi</span>
        </div>
      </div>
    </header>
  );
}