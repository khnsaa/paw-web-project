export function TechExplanation() {
  return (
    <section className="retro-window">
      <div className="window-header">
        <span>DOKUMENTASI_TEKNIS.MD</span>
        <span>[_][□][×]</span>
      </div>
      <div className="window-content docs-grid">
        <div className="doc-item">
          <h4>1. Git & GitHub</h4>
          <p>
            Digunakan untuk mencatat riwayat perubahan kode melalui commit bertahap, mengembangkan fitur secara terpisah lewat <code>branch</code>, meninjau perubahan dengan <em>Pull Request</em>, serta menyelesaikan <em>merge conflict</em>.
          </p>
        </div>
        <div className="doc-item">
          <h4>2. npm (Node Package Manager)</h4>
          <p>
            Mengelola paket pustaka pada <code>package.json</code> (memisahkan <code>dependencies</code> produksi dan <code>devDependencies</code> dengan aturan <em>semantic versioning</em>) serta menjalankan skrip <code>npm run dev</code> dan <code>npm run build</code>.
          </p>
        </div>
        <div className="doc-item">
          <h4>3. TypeScript & Transpiler</h4>
          <p>
            Menambahkan <em>static typing</em> (Interface, Union Type, Generics) agar kesalahan tipe data terdeteksi sebelum dijalankan. Karena browser hanya membaca JavaScript, <strong>transpiler</strong> mengubah kode <code>.ts/.tsx</code> menjadi <code>.js</code> standar.
          </p>
        </div>
        <div className="doc-item">
          <h4>4. Vite & Bundler</h4>
          <p>
            Menyediakan server pengembangan instan berbasis native ES Modules. Saat build produksi, <strong>bundler</strong> (Rollup) menggabungkan dan me-minify seluruh file TypeScript dan CSS menjadi aset statis di folder <code>dist/</code>.
          </p>
        </div>
        <div className="doc-item full">
          <h4>5. Environment Variables (.env)</h4>
          <p>
            Menyimpan konfigurasi aplikasi terpisah dari kode sumber (diakses via <code>import.meta.env.VITE_*</code>). File <code>.env</code> dimasukkan ke <code>.gitignore</code> agar kunci rahasia aman, sedangkan <code>.env.example</code> diunggah ke GitHub sebagai template.
          </p>
        </div>
      </div>
    </section>
  );
}