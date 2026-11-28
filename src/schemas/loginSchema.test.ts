import { describe, expect, it } from 'vitest';
import { loginSchema } from './loginSchema';

describe('loginSchema', () => {
  it('приймає логін і пароль', () => {
    expect(loginSchema.safeParse({ username: 'emilys', password: 'emilyspass' }).success).toBe(true);
  });

  it('обрізає пробіли в логіні та відхиляє порожні значення', () => {
    expect(loginSchema.parse({ username: '  emilys ', password: 'x' }).username).toBe('emilys');
    expect(loginSchema.safeParse({ username: '   ', password: 'x' }).success).toBe(false);
    expect(loginSchema.safeParse({ username: 'emilys', password: '' }).success).toBe(false);
  });
});
