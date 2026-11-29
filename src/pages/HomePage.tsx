import { Link } from 'react-router';
import { ProductShelf } from '@/components/home/ProductShelf';
import { CategoryChips } from '@/components/products/CategoryChips';
import { useCategories } from '@/hooks/useCategories';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { useProducts } from '@/hooks/useProducts';

const SHELF_SIZE = 4;

export function HomePage() {
  useDocumentTitle();
  const categories = useCategories();
  const deals = useProducts({ sortBy: 'discountPercentage', order: 'desc', pageSize: SHELF_SIZE });
  const topRated = useProducts({ sortBy: 'rating', order: 'desc', pageSize: SHELF_SIZE });

  return (
    <>
      <section className="py-3 mb-4">
        <h1 className="display-6 fw-bold">Усе потрібне в одному місці</h1>
        <p className="lead text-body-secondary mb-3">
          Знижки, найкращі за рейтингом товари та категорії. Шукати можна одразу з рядка вгорі.
        </p>
        <div className="d-flex flex-wrap gap-2">
          <Link to="/products" className="btn btn-primary">
            Відкрити каталог
          </Link>
          <Link to="/products?sort=discount-desc" className="btn btn-outline-primary">
            Усі знижки
          </Link>
        </div>
      </section>

      <section className="mb-5" aria-labelledby="categories-title">
        <h2 id="categories-title" className="h4 mb-3">
          Категорії
        </h2>
        <CategoryChips query={categories} />
      </section>

      <ProductShelf id="deals" title="Гарячі знижки" to="/products?sort=discount-desc" query={deals} />
      <ProductShelf id="top-rated" title="Найвище оцінені" to="/products?sort=rating-desc" query={topRated} />
    </>
  );
}
