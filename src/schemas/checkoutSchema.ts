import { z } from 'zod';
import { DELIVERY_METHODS } from '@/models/order';

export const checkoutSchema = z
  .object({
    fullName: z.string().trim().min(2, 'Вкажіть ім’я та прізвище'),
    phone: z
      .string()
      .trim()
      .refine((v) => /^\+?\d{10,13}$/.test(v.replace(/[\s()-]/g, '')), 'Введіть коректний номер телефону'),
    delivery: z.enum(DELIVERY_METHODS),
    address: z.string().trim(),
    comment: z.string().trim().max(300, 'Не більше 300 символів'),
  })
  .refine((v) => v.delivery === 'pickup' || v.address.length >= 5, {
    path: ['address'],
    message: 'Вкажіть адресу доставки (щонайменше 5 символів)',
  });

export type CheckoutFormValues = z.infer<typeof checkoutSchema>;
