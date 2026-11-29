import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { StockBadge } from './StockBadge';

describe('StockBadge', () => {
  it.each([
    [0, 'Немає в наявності'],
    [5, 'Залишилось 5 шт.'],
    [10, 'Залишилось 10 шт.'],
    [11, 'В наявності'],
  ])('залишок %i → «%s»', (stock, label) => {
    render(<StockBadge stock={stock} />);
    expect(screen.getByText(label)).toBeInTheDocument();
  });
});
