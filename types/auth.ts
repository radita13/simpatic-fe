export type UserRole = 'student' | 'lecturer' | 'admin';

export interface LoginCredentials {
  role: UserRole;
  credential: string;
  password: string;
}

export interface AuthUser {
  id: string;
  role: UserRole;
  name: string;
  email: string;
  nim?: string;
  nik?: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  user?: AuthUser;
  token?: string;
}

export interface Role {
  id: UserRole;
  label: string;
  inputLabel: string;
  inputPlaceholder: string;
}
