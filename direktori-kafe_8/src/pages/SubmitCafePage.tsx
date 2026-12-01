import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCafes } from '../context/CafeContext';
import type { Cafe } from '../types/cafe';

type FacilityOption = Cafe['facilities'][number];
const ALL_FACILITIES: FacilityOption[] = [
  'Wi-Fi Kencang',
  'Banyak Colokan',
  'Area Outdoor',
  'Mushola',
];

export function SubmitCafePage() {
  const { addCafe } = useCafes();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [area, setArea] = useState('');
  const [address, setAddress] = useState('');
  const [avgPrice, setAvgPrice] = useState('25000');
  const [openHours, setOpenHours] = useState('08:00 - 22:00');
  const [description, setDescription] = useState('');
  const [facilities, setFacilities] = useState<FacilityOption[]>(['Wi-Fi Kencang']);
  const [errorMsg, setErrorMsg] = useState('');

  const toggleFacility = (fac: FacilityOption) => {
    setFacilities((prev) =>
      prev.includes(fac) ? prev.filter((item) => item !== fac) : [...prev, fac]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !area.trim() || !address.trim()) {
      setErrorMsg('Nama kafe, area, dan alamat lengkap wajib diisi.');
      return;
    }
    if (Number(avgPrice) < 5000) {
      setErrorMsg('Estimasi harga rata-rata minimal Rp 5.000.');
      return;
    }
    if (facilities.length === 0) {
      setErrorMsg('Pilih minimal 1 fasilitas unggulan kafe.');
      return;
    }

    const createdId = addCafe({
      name: name.trim(),
      area: area.trim(),
      address: address.trim(),
      avgPrice: Number(avgPrice),
      openHours: openHours.trim() || '08:00 - 22:00',
      facilities,
      description:
        description.trim() ||
        'Spot nyaman untuk mengerjakan tugas kuliah dan diskusi kelompok.',
      image:
        'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=800&q=80',
    });

    navigate(`/cafes/${createdId}`);
  };

  return (
    <section className="retro-window">
      <div className="window-bar">
        <span>TAMBAH_KAFE_BARU.EXE</span>
        <span>[_][□][×]</span>
      </div>

      <form onSubmit={handleSubmit} className="window-body form-stack">
        <h3>Rekomendasikan Spot Nugas Baru</h3>
        {errorMsg && <div className="error-banner">{errorMsg}</div>}

        <div className="form-row-2">
          <input
            type="text"
            placeholder="Nama Kafe (misal: Kopi Kampus Cibiru)"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="text"
            placeholder="Area / Kecamatan (misal: Cibiru, Bandung)"
            value={area}
            onChange={(e) => setArea(e.target.value)}
          />
        </div>

        <input
          type="text"
          placeholder="Alamat Lengkap Jalan & Nomor"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />

        <div className="form-row-2">
          <input
            type="number"
            min={5000}
            step={1000}
            placeholder="Rata-rata Harga Menu (Rp)"
            value={avgPrice}
            onChange={(e) => setAvgPrice(e.target.value)}
          />
          <input
            type="text"
            placeholder="Jam Operasional (misal: 08:00 - 23:00)"
            value={openHours}
            onChange={(e) => setOpenHours(e.target.value)}
          />
        </div>

        <div className="checkbox-group">
          <label>Fasilitas Tersedia:</label>
          <div className="checkbox-list">
            {ALL_FACILITIES.map((fac) => (
              <label key={fac} className="checkbox-pill">
                <input
                  type="checkbox"
                  checked={facilities.includes(fac)}
                  onChange={() => toggleFacility(fac)}
                />
                <span>{fac}</span>
              </label>
            ))}
          </div>
        </div>

        <textarea
          rows={3}
          placeholder="Deskripsi singkat suasana kafe..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button type="submit" className="btn-primary">
          + Publikasikan ke Direktori
        </button>
      </form>
    </section>
  );
}