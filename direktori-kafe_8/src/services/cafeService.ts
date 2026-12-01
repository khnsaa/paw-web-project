import type { Cafe } from '../types/cafe';

const INITIAL_CAFES: Cafe[] = [
  {
    id: 'cafe-1',
    name: 'Kopi Tuku & Sudut Kode',
    area: 'Dago, Bandung',
    address: 'Jl. Ir. H. Juanda No. 112, Bandung',
    rating: 4.9,
    avgPrice: 28000,
    openHours: '07:00 - 23:00',
    facilities: ['Wi-Fi Kencang', 'Banyak Colokan', 'Mushola'],
    description: 'Kafe tenang bernuansa kayu dengan meja lebar dan stopkontak di setiap sudut, cocok untuk coding dan nugas seharian.',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80',
    reviews: [
      { id: 'r-1', author: 'Alya Khansa', rating: 5, comment: 'Wi-Fi stabil banget buat push repo & meeting online!', date: '2026-11-18' },
      { id: 'r-2', author: 'Raka Pratama', rating: 5, comment: 'Es kopi susunya pas dan colokannya melimpah.', date: '2026-11-21' },
    ],
  },
  {
    id: 'cafe-2',
    name: 'Ruang Seduh Cibiru',
    area: 'Cibiru, Bandung',
    address: 'Jl. A.H. Nasution No. 88, Cibiru, Bandung',
    rating: 4.7,
    avgPrice: 22000,
    openHours: '08:00 - 22:00',
    facilities: ['Wi-Fi Kencang', 'Banyak Colokan', 'Area Outdoor'],
    description: 'Basecamp favorit mahasiswa Teknik Informatika dekat kampus dengan harga ramah kantong dan area semi-outdoor sejuk.',
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80',
    reviews: [
      { id: 'r-3', author: 'Nadia Putri', rating: 5, comment: 'Dekat kampus, harga mahasiswa banget!', date: '2026-11-15' },
    ],
  },
  {
    id: 'cafe-3',
    name: 'Pixel Roastery & Library',
    area: 'Riau, Bandung',
    address: 'Jl. L.L.R.E. Martadinata No. 45, Bandung',
    rating: 4.8,
    avgPrice: 35000,
    openHours: '08:00 - 24:00',
    facilities: ['Wi-Fi Kencang', 'Banyak Colokan', 'Area Outdoor', 'Mushola'],
    description: 'Coffee shop berkonsep perpustakaan mini dengan bilik fokus kedap suara dan pilihan manual brew lengkap.',
    image: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=800&q=80',
    reviews: [
      { id: 'r-4', author: 'Dimas Arya', rating: 5, comment: 'Tempat terbaik buat ngejar deadline proyek akhir.', date: '2026-11-24' },
    ],
  },
  {
    id: 'cafe-4',
    name: 'Kala Senja Coffee Yard',
    area: 'Dipatiukur, Bandung',
    address: 'Jl. Dipatiukur No. 64, Bandung',
    rating: 4.6,
    avgPrice: 25000,
    openHours: '09:00 - 23:00',
    facilities: ['Wi-Fi Kencang', 'Area Outdoor'],
    description: 'Taman kopi terbuka di kawasan Dipatiukur dengan suasana santai untuk diskusi kelompok.',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80',
    reviews: [],
  },
  {
    id: 'cafe-5',
    name: 'Kopi Aksara Braga',
    area: 'Braga, Bandung',
    address: 'Jl. Braga No. 29, Bandung',
    rating: 4.5,
    avgPrice: 32000,
    openHours: '08:00 - 22:00',
    facilities: ['Wi-Fi Kencang', 'Mushola'],
    description: 'Kafe heritage bergaya klasik di jantung Braga dengan interior hangat dan pastry buatan sendiri.',
    image: 'https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=800&q=80',
    reviews: [],
  },
  {
    id: 'cafe-6',
    name: 'Terace Brew Buah Batu',
    area: 'Buah Batu, Bandung',
    address: 'Jl. Buah Batu No. 150, Bandung',
    rating: 4.7,
    avgPrice: 24000,
    openHours: '07:30 - 22:30',
    facilities: ['Wi-Fi Kencang', 'Banyak Colokan', 'Area Outdoor', 'Mushola'],
    description: 'Ruang kerja kasual dengan jaringan fiber cepat dan paket bundling kopi + camilan hemat.',
    image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80',
    reviews: [],
  },
];

export async function fetchCafesFromApi(): Promise<Cafe[]> {
  const response = await fetch('https://jsonplaceholder.typicode.com/users?_limit=3');
  if (!response.ok) {
    throw new Error('Gagal memuat data direktori kafe dari server.');
  }
  await new Promise((resolve) => setTimeout(resolve, 400));
  return INITIAL_CAFES;
}