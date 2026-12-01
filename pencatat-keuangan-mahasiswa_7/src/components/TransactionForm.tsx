import { useState, useEffect, type FormEvent } from 'react';
import type { Transaction, TransactionCategory, TransactionType } from '../types/transaction';

interface TransactionFormProps {
  editingTransaction: Transaction | null;
  onSave: (data: Omit<Transaction, 'id'>, editId?: string) => void;
  onCancelEdit: () => void;
}

const CATEGORIES: TransactionCategory[] = [
  'Uang Saku',
  'Beasiswa / Freelance',
  'Makan & Minum',
  'Transportasi',
  'Kuliah & Print',
  'Lainnya',
];

export function TransactionForm({
  editingTransaction,
  onSave,
  onCancelEdit,
}: TransactionFormProps) {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<TransactionType>('Pengeluaran');
  const [category, setCategory] = useState<TransactionCategory>('Makan & Minum');
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);

  useEffect(() => {
    if (editingTransaction) {
      setTitle(editingTransaction.title);
      setAmount(String(editingTransaction.amount));
      setType(editingTransaction.type);
      setCategory(editingTransaction.category);
      setDate(editingTransaction.date);
    } else {
      setTitle('');
      setAmount('');
      setType('Pengeluaran');
      setCategory('Makan & Minum');
      setDate(new Date().toISOString().split('T')[0]);
    }
  }, [editingTransaction]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const numericAmount = Number(amount);
    if (!title.trim() || numericAmount <= 0 || !date) return;

    onSave(
      {
        title: title.trim(),
        amount: numericAmount,
        type,
        category,
        date,
      },
      editingTransaction?.id
    );

    if (!editingTransaction) {
      setTitle('');
      setAmount('');
    }
  };

  return (
    <section className="retro-window">
      <div className="window-bar">
        <span>{editingTransaction ? 'EDIT_TRANSAKSI.EXE' : 'INPUT_TRANSAKSI.EXE'}</span>
        <span>[_][□][×]</span>
      </div>
      <form onSubmit={handleSubmit} className="window-body form-stack">
        <div className="form-row-2">
          <input
            type="text"
            placeholder="Keterangan (misal: Makan Siang Warteg, Uang Bulanan)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <input
            type="number"
            min={100}
            step={100}
            placeholder="Nominal (Rp)"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />
        </div>

        <div className="form-row-3">
          <select value={type} onChange={(e) => setType(e.target.value as TransactionType)}>
            <option value="Pengeluaran">Pengeluaran (-)</option>
            <option value="Pemasukan">Pemasukan (+)</option>
          </select>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as TransactionCategory)}
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
        </div>

        <div className="btn-group">
          <button type="submit" className="btn-primary">
            {editingTransaction ? 'Simpan Perubahan' : '+ Catat Transaksi'}
          </button>
          {editingTransaction && (
            <button type="button" className="btn-secondary" onClick={onCancelEdit}>
              Batal Edit
            </button>
          )}
        </div>
      </form>
    </section>
  );
}