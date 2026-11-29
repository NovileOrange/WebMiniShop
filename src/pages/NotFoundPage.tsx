import { Link } from 'react-router';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { EmptyState } from '@/components/common/EmptyState';

export function NotFoundPage() {
  useDocumentTitle('Сторінку не знайдено');
  return (
    <EmptyState
      title="Сторінку не знайдено"
      description="Перевірте адресу або поверніться на головну."
      action={<Link to="/" className="btn btn-primary">На головну</Link>}
    />
  );
}
