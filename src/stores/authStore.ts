import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AuthSession, AuthUser } from '@/models/user';

interface AuthState {
  token: string | null;
  user: AuthUser | null;
  notice: 'expired' | null;
  setSession: (session: AuthSession) => void;
  logout: () => void;
  expire: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      notice: null,
      setSession: ({ token, user }) => set({ token, user, notice: null }),
      logout: () => set({ token: null, user: null, notice: null }),
      expire: () => set({ token: null, user: null, notice: 'expired' }),
    }),
    {
      name: 'mini-shop-auth',
      partialize: (s) => ({ token: s.token, user: s.user }),
    },
  ),
);
