import { describe, expect, it } from 'vitest';
import { checkoutSchema } from './checkoutSchema';

const valid = {
  fullName: 'Іван Петренко',
  phone: '+380 50 123 45 67',
  delivery: 'nova-poshta' as const,
  address: 'вул. Шевченка, 1',
  comment: '',
};

const issuePaths = (input: unknown) => {
  const result = checkoutSchema.safeParse(input);
  return result.success ? [] : result.error.issues.map((i) => i.path.join('.'));
};

describe('checkoutSchema', () => {
  it('приймає коректні дані', () => {
    expect(checkoutSchema.safeParse(valid).success).toBe(true);
  });

  it('вимагає ім’я щонайменше з двох символів', () => {
    expect(issuePaths({ ...valid, fullName: ' І ' })).toContain('fullName');
  });

  it.each(['0501234567', '+380501234567', '(050) 123-45-67'])('приймає телефон %s', (phone) => {
    expect(checkoutSchema.safeParse({ ...valid, phone }).success).toBe(true);
  });

  it.each(['12345', 'abcdefghij', ''])('відхиляє телефон «%s»', (phone) => {
    expect(issuePaths({ ...valid, phone })).toContain('phone');
  });

  it('вимагає адресу для доставки', () => {
    expect(issuePaths({ ...valid, address: '' })).toEqual(['address']);
    expect(issuePaths({ ...valid, delivery: 'ukrposhta', address: 'abc' })).toEqual(['address']);
  });

  it('не вимагає адресу для самовивозу', () => {
    expect(checkoutSchema.safeParse({ ...valid, delivery: 'pickup', address: '' }).success).toBe(true);
  });

  it('обмежує коментар 300 символами', () => {
    expect(issuePaths({ ...valid, comment: 'a'.repeat(301) })).toContain('comment');
    expect(checkoutSchema.safeParse({ ...valid, comment: 'a'.repeat(300) }).success).toBe(true);
  });

  it('відхиляє невідомий спосіб доставки', () => {
    expect(issuePaths({ ...valid, delivery: 'drone' })).toContain('delivery');
  });
});
