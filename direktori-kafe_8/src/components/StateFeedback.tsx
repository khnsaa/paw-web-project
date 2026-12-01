interface StateFeedbackProps {
  type: 'loading' | 'error' | 'empty';
  message: string;
  onRetry?: () => void;
}

export function StateFeedback({ type, message, onRetry }: StateFeedbackProps) {
  return (
    <div className={`state-box state-${type}`}>
      <p>{message}</p>
      {type === 'error' && onRetry && (
        <button type="button" className="btn-primary" onClick={onRetry}>
          Coba Muat Ulang
        </button>
      )}
    </div>
  );
}