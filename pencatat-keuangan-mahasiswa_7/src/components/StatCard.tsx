import { formatRupiah } from '../utils/format';

interface StatCardProps {
  label: string;
  amount: number;
  variant: 'balance' | 'income' | 'expense';
  icon: string;
}

export function StatCard({ label, amount, variant, icon }: StatCardProps) {
  return (
    <div className={`retro-card stat-card stat-${variant}`}>
      <div className="stat-header">
        <span>{label}</span>
        <span>{icon}</span>
      </div>
      <div className="stat-value">{formatRupiah(amount)}</div>
    </div>
  );
}