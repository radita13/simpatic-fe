import { LoginCredentials } from '@/types/auth';

export interface ValidationError {
  field: string;
  message: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
}

export function validateLoginCredentials(credentials: Partial<LoginCredentials>): ValidationResult {
  const errors: ValidationError[] = [];

  if (!credentials.role) {
    errors.push({ field: 'role', message: 'Role is required' });
  } else if (!['student', 'lecturer', 'admin'].includes(credentials.role)) {
    errors.push({ field: 'role', message: 'Invalid role' });
  }

  if (!credentials.credential || credentials.credential.trim() === '') {
    errors.push({ field: 'credential', message: 'Credential is required' });
  } else if (credentials.credential.length < 5) {
    errors.push({ field: 'credential', message: 'Credential must be at least 5 characters' });
  }

  if (!credentials.password || credentials.password.trim() === '') {
    errors.push({ field: 'password', message: 'Password is required' });
  } else if (credentials.password.length < 6) {
    errors.push({ field: 'password', message: 'Password must be at least 6 characters' });
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

export function validateNIM(nim: string): boolean {
  return /^[0-9]{8,10}$/.test(nim);
}

export function validateNIK(nik: string): boolean {
  return /^[0-9]{16}$/.test(nik);
}
