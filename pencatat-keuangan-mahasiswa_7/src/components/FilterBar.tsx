import type { TransactionCategory, TransactionType } from '../types/transaction';

interface FilterBarProps {
  searchQuery: string;
  filterType: 'Semua' | TransactionType;
  filterCategory: 'Semua' | TransactionCategory;
  onSearchChange: (val: string) => void;
  onTypeChange: (val: 'Semua' | TransactionType) => void;
  onCategoryChange: (val: 'Semua' | TransactionCategory) => void;
  onReset: () => void;
}

export function FilterBar({
  searchQuery,
  filterType,
  filterCategory,
  onSearchChange,
  onTypeChange,
  onCategoryChange,
  onReset,
}: FilterBarProps) {
  const hasActiveFilter =
    searchQuery.trim() !== '' || filterType !== 'Semua' || filterCategory !== 'Semua';

  return (
    <div className="filter-bar">
      <input
        type="text"
        placeholder="🔍 Cari judul transaksi..."
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
      />

      <select
        value={filterType}
        onChange={(e) => onTypeChange(e.target.value as 'Semua' | TransactionType)}
      >
        <option value="Semua">Semua Tipe</option>
        <option value="Pemasukan">Pemasukan</option>
        <option value="Pengeluaran">Pengeluaran</option>
      </select>

      <select
        value={filterCategory}
        onChange={(e) => onCategoryChange(e.target.value as 'Semua' | TransactionCategory)}
      >
        <option value="Semua">Semua Kategori</option>
        <option value="Uang Saku">Uang Saku</option>
        <option value="Beasiswa / Freelance">Beasiswa / Freelance</option>
        <option value="Makan & Minum">Makan &amp; Minum</option>
        <option value="Transportasi">Transportasi</option>
        <option value="Kuliah & Print">Kuliah &amp; Print</option>
        <option value="Lainnya">Lainnya</option>
      </select>

      {hasActiveFilter && (
        <button type="button" className="btn-secondary" onClick={onReset}>
          Reset Filter
        </button>
      )}
    </div>
  );
}