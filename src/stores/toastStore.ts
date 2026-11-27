import { create } from 'zustand';

type ToastVariant = 'success' | 'warning' | 'danger';

interface Toast {
  id: number;
  message: string;
  variant: ToastVariant;
}

interface ToastState {
  toasts: Toast[];
  push: (message: string, variant?: ToastVariant) => void;
  dismiss: (id: number) => void;
}

const TOAST_LIFETIME_MS = 3500;
const MAX_VISIBLE = 3;
let nextId = 1;

export const useToastStore = create<ToastState>()((set, get) => ({
  toasts: [],
  push: (message, variant = 'success') => {
    const id = nextId++;
    set((state) => ({ toasts: [...state.toasts.slice(-(MAX_VISIBLE - 1)), { id, message, variant }] }));
    window.setTimeout(() => get().dismiss(id), TOAST_LIFETIME_MS);
  },
  dismiss: (id) => set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),
}));
