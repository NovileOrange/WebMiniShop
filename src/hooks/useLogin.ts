import { useMutation } from '@tanstack/react-query';
import type { Credentials } from '@/models/user';
import { authRepository } from '@/repositories/AuthRepository';
import { useAuthStore } from '@/stores/authStore';

export function useLogin() {
  const setSession = useAuthStore((s) => s.setSession);

  return useMutation({
    mutationFn: (credentials: Credentials) => authRepository.login(credentials),
    onSuccess: (session) => setSession(session),
  });
}
