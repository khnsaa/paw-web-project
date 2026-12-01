import type { Transaction } from '../types/transaction';
import { formatRupiah } from '../utils/format';

interface TransactionItemProps {
  transaction: Transaction;
  onEdit: (tx: Transaction) => void;
  onDelete: (id: string) => void;
}

export function TransactionItem({ transaction, onEdit, onDelete }: TransactionItemProps) {
  const isIncome = transaction.type === 'Pemasukan';

  return (
    <div className="tx-item">
      <div className="tx-info">
        <div className="tx-title-row">
          <span className={`type-tag ${isIncome ? 'tag-in' : 'tag-out'}`}>
            {isIncome ? '+ MASUK' : '- KELUAR'}
          </span>
          <strong>{transaction.title}</strong>
        </div>
        <div className="tx-meta">
          <span>📁 {transaction.category}</span>
          <span>• 📅 {transaction.date}</span>
        </div>
      </div>

      <div className="tx-actions">
        <span className={`tx-amount ${isIncome ? 'text-in' : 'text-out'}`}>
          {isIncome ? '+' : '-'} {formatRupiah(transaction.amount)}
        </span>
        <button type="button" className="btn-sm" onClick={() => onEdit(transaction)}>
          Edit
        </button>
        <button
          type="button"
          className="btn-sm btn-danger"
          onClick={() => onDelete(transaction.id)}
        >
          Hapus
        </button>
      </div>
    </div>
  );
}