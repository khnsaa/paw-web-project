export type TransactionType = 'Pemasukan' | 'Pengeluaran';

export type TransactionCategory =
  | 'Uang Saku'
  | 'Beasiswa / Freelance'
  | 'Makan & Minum'
  | 'Transportasi'
  | 'Kuliah & Print'
  | 'Lainnya';

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  type: TransactionType;
  category: TransactionCategory;
  date: string;
}