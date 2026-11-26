import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { makeProduct } from '@/test/fixtures';
import { PriceTag } from './PriceTag';

describe('PriceTag', () => {
  it('показує стару ціну та знижку, якщо вона помітна', () => {
    render(<PriceTag product={makeProduct(1, { price: 100, finalPrice: 90, discountPercentage: 10 })} />);
    expect(screen.getByText('$90.00')).toBeInTheDocument();
    expect(screen.getByText('$100.00')).toBeInTheDocument();
    expect(screen.getByText('-10%')).toBeInTheDocument();
  });

  it('не показує знижку менше 1%', () => {
    render(<PriceTag product={makeProduct(1, { price: 100, finalPrice: 99.5, discountPercentage: 0.5 })} />);
    expect(screen.getByText('$99.50')).toBeInTheDocument();
    expect(screen.queryByText('$100.00')).not.toBeInTheDocument();
    expect(screen.queryByText(/%/)).not.toBeInTheDocument();
  });
});
