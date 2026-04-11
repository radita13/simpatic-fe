import { z } from 'zod';

export const academicPeriodSchema = z.object({
  year: z.coerce
    .number({
      message: 'Tahun harus berupa angka',
    })
    .min(2000, 'Tahun tidak valid')
    .max(2100, 'Tahun tidak valid'),
  semester: z.coerce
    .number({
      message: 'Semester harus berupa angka',
    })
    .min(1, 'Minimal semester 1')
    .max(8, 'Maksimal semester 8'),
  isActive: z.boolean().default(false).optional(),
});

export type AcademicPeriodFormValues = z.infer<typeof academicPeriodSchema>;
