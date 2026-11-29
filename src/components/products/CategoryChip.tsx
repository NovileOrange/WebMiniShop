import { Link } from 'react-router';
import { formatCategory } from '@/utils/format';

interface CategoryChipProps {
  slug: string;
}

export function CategoryChip({ slug }: CategoryChipProps) {
  return (
    <Link
      to={`/products?category=${encodeURIComponent(slug)}`}
      className="btn btn-outline-secondary btn-sm"
    >
      {formatCategory(slug)}
    </Link>
  );
}
