import { useState, useEffect } from 'react';
import type { Transaction, TransactionCategory, TransactionType } from './types/transaction';
import { Navbar } from './components/Navbar';
import { StatCard } from './components/StatCard';
import { TransactionForm } from './components/TransactionForm';
import { FilterBar } from './components/FilterBar';
import { TransactionList } from './components/TransactionList';
import { Footer } from './components/Footer';
import './App.css';

const STORAGE_KEY = 'pixelwallet_alya_1247050105';

const INITIAL_DATA: Transaction[] = [
  {
    id: 'tx-1',
    title: 'Uang Saku Bulanan',
    amount: 1500000,
    type: 'Pemasukan',
    category: 'Uang Saku',
    date: '2026-11-01',
  },
  {
    id: 'tx-2',
    title: 'Print Laporan Praktikum PAW & Basis Data',
    amount: 35000,
    type: 'Pengeluaran',
    category: 'Kuliah & Print',
    date: '2026-11-12',
  },
  {
    id: 'tx-3',
    title: 'Makan Siang & Kopi Kampus',
    amount: 42000,
    type: 'Pengeluaran',
    category: 'Makan & Minum',
    date: '2026-11-20',
  },
];

export function App() {
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? (JSON.parse(saved) as Transaction[]) : INITIAL_DATA;
  });

  const [editingTx, setEditingTx] = useState<Transaction | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'Semua' | TransactionType>('Semua');
  const [filterCategory, setFilterCategory] = useState<'Semua' | TransactionCategory>('Semua');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  }, [transactions]);

  const handleSaveTransaction = (data: Omit<Transaction, 'id'>, editId?: string) => {
    if (editId) {
      setTransactions((prev) =>
        prev.map((item) => (item.id === editId ? { ...data, id: editId } : item))
      );
      setEditingTx(null);
    } else {
      const newTx: Transaction = {
        ...data,
        id: `tx-${Date.now()}`,
      };
      setTransactions((prev) => [newTx, ...prev]);
    }
  };

  const handleDeleteTransaction = (id: string) => {
    if (window.confirm('Hapus catatan transaksi ini?')) {
      setTransactions((prev) => prev.filter((item) => item.id !== id));
      if (editingTx?.id === id) setEditingTx(null);
    }
  };

  const handleResetFilter = () => {
    setSearchQuery('');
    setFilterType('Semua');
    setFilterCategory('Semua');
  };

  const totalIncome = transactions
    .filter((t) => t.type === 'Pemasukan')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === 'Pengeluaran')
    .reduce((sum, t) => sum + t.amount, 0);

  const netBalance = totalIncome - totalExpense;

  const filteredTransactions = transactions.filter((t) => {
    const matchesSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === 'Semua' || t.type === filterType;
    const matchesCat = filterCategory === 'Semua' || t.category === filterCategory;
    return matchesSearch && matchesType && matchesCat;
  });

  return (
    <div className="wallet-app">
      <div className="wallet-container">
        <Navbar
          studentName="Alya Khansa Dzafira"
          studentNim="1247050105"
          totalTransactions={transactions.length}
        />

        <section className="stats-grid">
          <StatCard label="SALDO BERSIH" amount={netBalance} variant="balance" icon="💰" />
          <StatCard label="TOTAL PEMASUKAN" amount={totalIncome} variant="income" icon="📈" />
          <StatCard label="TOTAL PENGELUARAN" amount={totalExpense} variant="expense" icon="📉" />
        </section>

        <TransactionForm
          editingTransaction={editingTx}
          onSave={handleSaveTransaction}
          onCancelEdit={() => setEditingTx(null)}
        />

        <section className="retro-window">
          <div className="window-bar">
            <span>RIWAYAT_TRANSAKSI.DB ({filteredTransactions.length} ITEM)</span>
            <span>[_][□][×]</span>
          </div>
          <div className="window-body">
            <FilterBar
              searchQuery={searchQuery}
              filterType={filterType}
              filterCategory={filterCategory}
              onSearchChange={setSearchQuery}
              onTypeChange={setFilterType}
              onCategoryChange={setFilterCategory}
              onReset={handleResetFilter}
            />
            <TransactionList
              transactions={filteredTransactions}
              onEdit={(tx) => setEditingTx(tx)}
              onDelete={handleDeleteTransaction}
            />
          </div>
        </section>

        <Footer studentName="Alya Khansa Dzafira" studentNim="1247050105" />
      </div>
    </div>
  );
}

export default App;