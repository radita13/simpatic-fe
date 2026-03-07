'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { GraduationCap, Users, Eye, EyeOff } from 'lucide-react';
import { cn } from '@/lib/utils/utils';
import { UserRole } from '@/types/auth';
import { loginSchema, LoginFormData } from '@/validators/login';
import { useLogin } from '@/hooks/auth/useLogin';
import AuthLayout from '@/components/layouts/auth/AuthLayout';
import { toast } from 'sonner';
import Link from 'next/link';

const roles: { id: UserRole; label: string; icon: React.ReactNode }[] = [
  { id: 'student', label: 'Mahasiswa', icon: <GraduationCap className='h-6 w-6' /> },
  { id: 'lecturer', label: 'Dosen', icon: <Users className='h-6 w-6' /> },
];

export default function LoginForm() {
  const [selectedRole, setSelectedRole] = useState<UserRole>('student');
  const [showPassword, setShowPassword] = useState(false);
  const { login, isLoading } = useLogin({
    onError: (msg) => toast.error(msg),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const handleRoleChange = (roleId: UserRole) => {
    setSelectedRole(roleId);
  };

  const onSubmit = async (data: LoginFormData) => {
    await login(
      {
        identifier: data.identifier,
        password: data.password,
      },
      selectedRole,
    );
  };

  return (
    <div className='flex h-screen w-full overflow-hidden'>
      <AuthLayout />

      <div className='flex flex-1 flex-col justify-center bg-white px-8 py-12 sm:px-12 lg:px-20 xl:px-32'>
        <div className='mx-auto w-full lg:mx-0'>
          <Card className='border-0 shadow-none'>
            <CardHeader className='px-0 pb-4'>
              <CardTitle className='text-heading-text mb-2 text-3xl font-bold'>
                Selamat Datang
              </CardTitle>
              <CardDescription className='text-body-text text-base'>
                Silahkan masuk dengan data yang terdaftar
              </CardDescription>
            </CardHeader>

            <CardContent className='px-0'>
              <form onSubmit={handleSubmit(onSubmit)} className='space-y-6'>
                <div>
                  <Label className='text-heading-text text-md mb-3 block font-semibold'>
                    Sebagai Apa?
                  </Label>
                  <div className='grid grid-cols-2 gap-3'>
                    {roles.map((role) => (
                      <button
                        key={role.id}
                        type='button'
                        onClick={() => handleRoleChange(role.id)}
                        className={cn(
                          'flex flex-col items-center justify-center rounded-lg border-2 px-3 py-4 transition-all duration-200',
                          selectedRole === role.id
                            ? 'border-brand-primary bg-brand-primary/5'
                            : 'border-[#e2e8f0] bg-white hover:border-[#cbd5e1]',
                        )}
                      >
                        <div
                          className={cn(
                            'mb-2',
                            selectedRole === role.id
                              ? 'text-brand-primary'
                              : 'text-placeholder-text',
                          )}
                        >
                          {role.icon}
                        </div>
                        <span
                          className={cn(
                            'text-sm font-medium',
                            selectedRole === role.id
                              ? 'text-brand-primary'
                              : 'text-placeholder-text',
                          )}
                        >
                          {role.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className='space-y-2'>
                  <Label htmlFor='identifier' className='text-heading-text text-sm font-semibold'>
                    {selectedRole === 'student' ? 'NIM' : 'NIK'}
                  </Label>
                  <Input
                    id='identifier'
                    type='text'
                    placeholder={selectedRole === 'student' ? 'Masukkan NIM' : 'Masukkan NIK'}
                    className={cn(
                      'text-heading-text placeholder:text-placeholder-text focus:border-brand-primary focus:ring-brand-primary/20 h-12 w-full rounded-lg border-[#e2e8f0] pr-12',
                      errors.identifier && 'border-destructive focus:border-destructive',
                    )}
                    {...register('identifier')}
                  />
                  {errors.identifier && (
                    <p className='text-destructive text-sm'>{errors.identifier.message}</p>
                  )}
                </div>

                <div className='space-y-2'>
                  <Label htmlFor='password' className='text-heading-text text-sm font-semibold'>
                    Password
                  </Label>
                  <div className='relative'>
                    <Input
                      id='password'
                      type={showPassword ? 'text' : 'password'}
                      placeholder='Masukkan password'
                      className={cn(
                        'text-heading-text placeholder:text-placeholder-text focus:border-brand-primary focus:ring-brand-primary/20 h-12 w-full rounded-lg border-[#e2e8f0] pr-12',
                        errors.password && 'border-destructive focus:border-destructive',
                      )}
                      {...register('password')}
                    />
                    <button
                      type='button'
                      onClick={() => setShowPassword(!showPassword)}
                      className='text-placeholder-text hover:text-body-text absolute top-1/2 right-4 -translate-y-1/2 transition-colors'
                    >
                      {showPassword ? <EyeOff className='h-5 w-5' /> : <Eye className='h-5 w-5' />}
                    </button>
                  </div>
                  {errors.password && (
                    <p className='text-destructive text-sm'>{errors.password.message}</p>
                  )}
                </div>

                <div className='flex justify-end'>
                  <Link
                    href='/auth/forgot-password'
                    className='text-brand-primary hover:text-body-text text-sm font-semibold transition-colors'
                  >
                    Lupa Password?
                  </Link>
                </div>

                <Button
                  type='submit'
                  disabled={isLoading}
                  className='bg-brand-primary shadow-brand-primary/25 hover:bg-brand-primary/80 flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-lg font-semibold text-white shadow-lg transition-all duration-200 disabled:opacity-50'
                >
                  {isLoading ? 'Memasuki...' : 'Masuk'}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
