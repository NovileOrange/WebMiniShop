interface PaginationProps {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}

function getPageItems(page: number, total: number): (number | 'gap')[] {
  const numbers = [...new Set([1, total, page - 1, page, page + 1])]
    .filter((n) => n >= 1 && n <= total)
    .sort((a, b) => a - b);

  const items: (number | 'gap')[] = [];
  numbers.forEach((n, i) => {
    if (i > 0 && n - numbers[i - 1] > 1) items.push('gap');
    items.push(n);
  });
  return items;
}

export function Pagination({ page, totalPages, onChange }: PaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <nav aria-label="Сторінки каталогу">
      <ul className="pagination justify-content-center flex-wrap mb-0">
        <li className={`page-item${page === 1 ? ' disabled' : ''}`}>
          <button
            type="button"
            className="page-link"
            aria-label="Попередня сторінка"
            disabled={page === 1}
            onClick={() => onChange(page - 1)}
          >
            Назад
          </button>
        </li>
        {getPageItems(page, totalPages).map((item, i) =>
          item === 'gap' ? (
            <li key={`gap-${i}`} className="page-item disabled" aria-hidden="true">
              <span className="page-link">…</span>
            </li>
          ) : (
            <li key={item} className={`page-item${item === page ? ' active' : ''}`}>
              <button
                type="button"
                className="page-link"
                aria-label={`Сторінка ${item}`}
                aria-current={item === page ? 'page' : undefined}
                onClick={() => onChange(item)}
              >
                {item}
              </button>
            </li>
          ),
        )}
        <li className={`page-item${page === totalPages ? ' disabled' : ''}`}>
          <button
            type="button"
            className="page-link"
            aria-label="Наступна сторінка"
            disabled={page === totalPages}
            onClick={() => onChange(page + 1)}
          >
            Далі
          </button>
        </li>
      </ul>
    </nav>
  );
}
