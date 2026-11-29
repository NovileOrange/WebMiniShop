import { http } from '@/api/httpClient';
import { toAuthUser } from '@/mappers/authMapper';
import type { AuthSession, Credentials } from '@/models/user';
import type { LoginResponseDto } from '@/types/dto';

export interface AuthRepository {
  login(credentials: Credentials): Promise<AuthSession>;
}

class DummyJsonAuthRepository implements AuthRepository {
  async login({ username, password }: Credentials): Promise<AuthSession> {
    const dto = await http<LoginResponseDto>('/auth/login', {
      method: 'POST',
      body: { username, password, expiresInMins: 60 },
    });
    return { token: dto.accessToken, user: toAuthUser(dto) };
  }
}

export const authRepository: AuthRepository = new DummyJsonAuthRepository();
