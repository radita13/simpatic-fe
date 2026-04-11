import { z } from 'zod';

export const forgotPasswordSchema = z.object({
  email: z.string().email('Email tidak valid').min(1, 'Email wajib diisi'),
});

export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;

export const resetPasswordSchema = z
  .object({
    password: z.string().min(8, 'Password minimal 8 karakter'),
    confirmPassword: z.string().min(8, 'Password minimal 8 karakter'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Password tidak cocok',
    path: ['confirmPassword'],
  });

export type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;

export const loginSchema = z.object({
  identifier: z.string().min(1, 'Identifier wajib diisi').min(3, 'Identifier minimal 3 karakter'),
  password: z.string().min(1, 'Password wajib diisi').min(6, 'Password minimal 6 karakter'),
});

export type LoginFormData = z.infer<typeof loginSchema>;

export const changePasswordSchema = z
  .object({
    oldPassword: z
      .string()
      .min(1, 'Password lama wajib diisi')
      .min(6, 'Password minimal 6 karakter'),
    newPassword: z
      .string()
      .min(1, 'Password baru wajib diisi')
      .min(6, 'Password baru minimal 6 karakter'),
    confirmPassword: z.string().min(1, 'Konfirmasi password wajib diisi'),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: 'Password baru tidak cocok',
    path: ['confirmPassword'],
  });

export type ChangePasswordFormData = z.infer<typeof changePasswordSchema>;
