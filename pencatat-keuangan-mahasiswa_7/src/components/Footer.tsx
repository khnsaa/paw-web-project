interface FooterProps {
  studentName: string;
  studentNim: string;
}

export function Footer({ studentName, studentNim }: FooterProps) {
  return (
    <footer className="retro-card footer-box">
      <span>© 2026 {studentName} ({studentNim}) — Pengembangan Aplikasi Web</span>
      <span>Built with React + Vite + TypeScript</span>
    </footer>
  );
}
