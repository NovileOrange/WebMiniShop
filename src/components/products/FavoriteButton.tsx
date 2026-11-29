import { selectIsFavorite, useFavoritesStore } from '@/stores/favoritesStore';
import { useToastStore } from '@/stores/toastStore';

interface FavoriteButtonProps {
  productId: number;
  title: string;
  withLabel?: boolean;
  className?: string;
}

export function FavoriteButton({ productId, title, withLabel = false, className = '' }: FavoriteButtonProps) {
  const active = useFavoritesStore(selectIsFavorite(productId));
  const toggle = useFavoritesStore((s) => s.toggle);
  const pushToast = useToastStore((s) => s.push);

  function handleClick() {
    toggle(productId);
    pushToast(active ? `«${title}» прибрано з обраного` : `«${title}» додано в обране`);
  }

  return (
    <button
      type="button"
      className={`btn btn-outline-danger${withLabel ? '' : ' btn-sm'} ${className}`.trim()}
      aria-pressed={active}
      aria-label={active ? `Прибрати з обраного: ${title}` : `Додати в обране: ${title}`}
      onClick={handleClick}
    >
      <span aria-hidden="true">{active ? '♥' : '♡'}</span>
      {withLabel && <span className="ms-2">{active ? 'В обраному' : 'В обране'}</span>}
    </button>
  );
}
