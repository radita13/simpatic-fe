import { LoginCredentials, AuthResponse } from '@/types/auth';

const MOCK_DELAY = 500;

export async function login(credentials: LoginCredentials): Promise<AuthResponse> {
  await new Promise((resolve) => setTimeout(resolve, MOCK_DELAY));

  if (!credentials.credential || !credentials.password) {
    return {
      success: false,
      message: 'Credential and password are required',
    };
  }

  if (credentials.password.length < 6) {
    return {
      success: false,
      message: 'Invalid credentials',
    };
  }

  return {
    success: true,
    message: 'Login successful',
    user: {
      id: '1',
      role: credentials.role,
      name: credentials.role === 'student' ? 'John Doe' : 'Dr. Jane Smith',
      email: credentials.role === 'student' ? 'john@student.ac.id' : 'jane@lecturer.ac.id',
      nim: credentials.role === 'student' ? credentials.credential : undefined,
      nik: credentials.role === 'lecturer' ? credentials.credential : undefined,
    },
    token: 'mock-jwt-token',
  };
}

export async function logout(): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, MOCK_DELAY));
}

export async function refreshToken(token: string): Promise<string | null> {
  await new Promise((resolve) => setTimeout(resolve, MOCK_DELAY));
  return token ? 'refreshed-mock-jwt-token' : null;
}
