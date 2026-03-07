export type UserRole = 'student' | 'lecturer' | 'admin';

export interface LoginCredentials {
  identifier: string;
  password: string;
}

export interface AuthProfile {
  id: number;
  name: string;
  nim?: string;
  nik?: string;
}

export interface AuthUser {
  id: number;
  email: string;
  role: UserRole;
  profile: AuthProfile;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data?: {
    user: AuthUser;
  };
}

export interface MeResponse {
  success: boolean;
  data?: {
    user: AuthUser;
  };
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
