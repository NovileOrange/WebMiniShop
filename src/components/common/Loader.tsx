interface LoaderProps {
  label?: string;
}

export function Loader({ label = 'Завантаження…' }: LoaderProps) {
  return (
    <div className="d-flex align-items-center justify-content-center gap-2 py-5" role="status">
      <div className="spinner-border spinner-border-sm" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}
