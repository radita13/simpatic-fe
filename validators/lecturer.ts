import { z } from 'zod';

export const lecturerSchema = z.object({
  name: z.string().min(1, 'Nama dosen wajib diisi'),
  email: z.string().email('Format email tidak valid'),
  lecturerCode: z.string().min(3, 'NIK / Kode Dosen minimal 3 karakter'),
});

export type LecturerFormValues = z.infer<typeof lecturerSchema>;
