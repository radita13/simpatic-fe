export type UserRole = 'student' | 'lecturer' | 'admin';

export interface LoginCredentials {
  identifier: string;
  password: string;
}

export interface AuthProfile {
  id: string;
  name: string;
  nim?: string;
  nik?: string;
}

export interface AuthUser {
  id: string;
  email: string;
  role: UserRole;
  profile: AuthProfile;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data?: Partial<AuthUser> & {
    accessToken?: string;
    refreshToken?: string;
    'user-id'?: string;
    name?: string;
  };
}

export interface MeResponse {
  success: boolean;
  data?: AuthUser;
}

export interface ChangePasswordCredentials {
  oldPassword: string;
  newPassword: string;
}

export interface Role {
  id: UserRole;
  label: string;
  inputLabel: string;
  inputPlaceholder: string;
}

export interface ActionResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
}
