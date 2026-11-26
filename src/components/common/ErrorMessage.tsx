interface ErrorMessageProps {
  error: unknown;
  title?: string;
  onRetry?: () => void;
}

export function ErrorMessage({ error, title = 'Не вдалося завантажити дані', onRetry }: ErrorMessageProps) {
  const message = error instanceof Error ? error.message : 'Сталася невідома помилка';
  return (
    <div className="alert alert-danger d-flex flex-wrap align-items-center gap-3" role="alert">
      <div className="flex-grow-1">
        <strong className="d-block">{title}</strong>
        <span>{message}</span>
      </div>
      {onRetry && (
        <button type="button" className="btn btn-outline-danger btn-sm" onClick={onRetry}>
          Спробувати ще раз
        </button>
      )}
    </div>
  );
}
