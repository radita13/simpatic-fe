import { z } from 'zod';

export const courseSchema = z.object({
  code: z.string().min(2, 'Kode Mata Kuliah wajib diisi (min. 2 karakter)'),
  name: z.string().min(3, 'Nama Mata Kuliah wajib diisi (min. 3 karakter)'),
  description: z.string().optional(),
  coordinatorId: z.string().optional().nullable(),
  lecturerManualUrl: z.string().url('Format URL tidak valid').optional().or(z.literal('')),
  studentManualUrl: z.string().url('Format URL tidak valid').optional().or(z.literal('')),
});

export type CourseFormValues = z.infer<typeof courseSchema>;
