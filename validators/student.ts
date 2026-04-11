import { z } from 'zod';

const PRODI_OPTIONS = ['D3_KEPERAWATAN', 'SARJANA_FARMASI', 'PENDIDIKAN_PROFESI_NERS'] as const;
const STATUS_OPTIONS = ['AKTIF', 'CUTI', 'LULUS'] as const;

export const studentSchema = z.object({
  nim: z.string().min(1, 'NIM harus diisi'),
  name: z.string().min(1, 'Nama lengkap harus diisi'),
  email: z.string().email('Email tidak valid').min(1, 'Email harus diisi'),
  prodi: z.enum(PRODI_OPTIONS, {
    message: 'Program studi harus dipilih',
  }),
  academicPeriodId: z
    .string()
    .min(1, 'Periode akademik harus dipilih')
    .uuid('Periode akademik tidak valid'),
  status: z.enum(STATUS_OPTIONS, {
    message: 'Status harus dipilih',
  }),
});

export type StudentFormValues = z.infer<typeof studentSchema>;

export const editStudentSchema = studentSchema.omit({ academicPeriodId: true }).partial({
  nim: true,
  name: true,
  email: true,
  prodi: true,
  status: true,
});

export type EditStudentFormValues = z.infer<typeof editStudentSchema>;
