import { z } from 'zod';

export const pcesTemplateSchema = z.object({
  name: z.string().min(3, 'Nama template minimal 3 karakter'),
  description: z.string().optional(),
  courseOfferingId: z.string().uuid('Pilih mata kuliah terlebih dahulu'),
  minScore: z.number().min(0).max(100),
});

export const pcesCategorySchema = z.object({
  name: z.string().min(2, 'Nama kategori minimal 2 karakter'),
  description: z.string().optional(),
});

export const pcesIndicatorSchema = z.object({
  description: z.string().min(5, 'Deskripsi indikator minimal 5 karakter'),
});

export const pcesThresholdSchema = z.object({
  academicPeriodId: z.string().uuid('ID periode akademik tidak valid'),
  threshold: z.number().min(0).max(100, 'Threshold maksimal 100'),
});

export type PcesTemplateFormValues = z.infer<typeof pcesTemplateSchema>;
export type PcesCategoryFormValues = z.infer<typeof pcesCategorySchema>;
export type PcesIndicatorFormValues = z.infer<typeof pcesIndicatorSchema>;
export type PcesThresholdFormValues = z.infer<typeof pcesThresholdSchema>;
