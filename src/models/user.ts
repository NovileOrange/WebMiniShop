export interface AuthUser {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  image: string;
}

export interface Credentials {
  username: string;
  password: string;
}

export interface AuthSession {
  token: string;
  user: AuthUser;
}
