const LOW_STOCK_THRESHOLD = 10;

export function StockBadge({ stock }: { stock: number }) {
  if (stock === 0) return <span className="badge text-bg-danger">Немає в наявності</span>;
  if (stock <= LOW_STOCK_THRESHOLD) {
    return <span className="badge text-bg-warning">Залишилось {stock} шт.</span>;
  }
  return <span className="badge text-bg-success">В наявності</span>;
}
