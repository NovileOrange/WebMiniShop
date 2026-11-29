import { isRouteErrorResponse, Link, useRouteError } from 'react-router';
import { EmptyState } from '@/components/common/EmptyState';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { NotFoundPage } from './NotFoundPage';

function UnexpectedError({ error }: { error: unknown }) {
  useDocumentTitle('Щось пішло не так');
  const details = error instanceof Error ? error.message : null;

  return (
    <EmptyState
      title="Щось пішло не так"
      description="Сторінку не вдалося показати. Перевірте з’єднання й спробуйте ще раз."
      action={
        <>
          {details && <p className="small text-body-secondary">{details}</p>}
          <div className="d-flex justify-content-center gap-2">
            <button type="button" className="btn btn-primary" onClick={() => window.location.reload()}>
              Спробувати ще раз
            </button>
            <Link to="/" className="btn btn-outline-secondary">
              На головну
            </Link>
          </div>
        </>
      }
    />
  );
}

export function RouteErrorPage() {
  const error = useRouteError();
  if (isRouteErrorResponse(error) && error.status === 404) return <NotFoundPage />;
  return <UnexpectedError error={error} />;
}
