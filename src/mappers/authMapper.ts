import type { AuthUser } from '@/models/user';
import type { LoginResponseDto } from '@/types/dto';

export function toAuthUser(dto: LoginResponseDto): AuthUser {
  return {
    id: dto.id,
    username: dto.username,
    email: dto.email,
    firstName: dto.firstName,
    lastName: dto.lastName,
    image: dto.image,
  };
}
