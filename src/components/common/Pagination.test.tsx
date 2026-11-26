import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Pagination } from './Pagination';

describe('Pagination', () => {
  it('нічого не показує, якщо сторінка одна', () => {
    const { container } = render(<Pagination page={1} totalPages={1} onChange={vi.fn()} />);
    expect(container).toBeEmptyDOMElement();
  });

  it('позначає поточну сторінку та вимикає «Назад» на першій', () => {
    render(<Pagination page={1} totalPages={5} onChange={vi.fn()} />);
    expect(screen.getByRole('button', { name: 'Сторінка 1' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('button', { name: 'Попередня сторінка' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Наступна сторінка' })).toBeEnabled();
  });

  it('вимикає «Далі» на останній сторінці', () => {
    render(<Pagination page={5} totalPages={5} onChange={vi.fn()} />);
    expect(screen.getByRole('button', { name: 'Наступна сторінка' })).toBeDisabled();
  });

  it('викликає onChange з номером обраної сторінки', async () => {
    const onChange = vi.fn();
    render(<Pagination page={2} totalPages={5} onChange={onChange} />);
    await userEvent.click(screen.getByRole('button', { name: 'Сторінка 5' }));
    await userEvent.click(screen.getByRole('button', { name: 'Наступна сторінка' }));
    await userEvent.click(screen.getByRole('button', { name: 'Попередня сторінка' }));
    expect(onChange.mock.calls).toEqual([[5], [3], [1]]);
  });

  it('скорочує довгий список сторінок крапками', () => {
    render(<Pagination page={10} totalPages={20} onChange={vi.fn()} />);
    const labels = screen.getAllByRole('button').map((b) => b.textContent);
    expect(labels).toEqual(['Назад', '1', '9', '10', '11', '20', 'Далі']);
    expect(screen.getAllByText('…')).toHaveLength(2);
  });
});
