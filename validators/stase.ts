import * as z from 'zod';

/**
 * Validator for Stase (Clinical Rotation Wave)
 */
export const staseSchema = z
  .object({
    name: z.string().min(1, 'Nama gelombang harus diisi'),
    courseOfferingId: z.string().min(1, 'Mata kuliah harus dipilih'),
    startDate: z.string().min(1, 'Tanggal mulai harus diisi'),
    endDate: z.string().min(1, 'Tanggal selesai harus diisi'),
  })
  .refine(
    (data) => {
      const start = new Date(data.startDate);
      const end = new Date(data.endDate);
      return start <= end;
    },
    {
      message: 'Tanggal mulai tidak boleh setelah tanggal selesai',
      path: ['endDate'],
    },
  );

export type StaseFormValues = z.infer<typeof staseSchema>;

/**
 * Validator for Stase Groups (Clinical Groups)
 */
export const staseGroupSchema = z.object({
  name: z.string().min(1, 'Nama kelompok harus diisi'),
  hospitalId: z.string().min(1, 'Rumah sakit harus dipilih'),
});

export type StaseGroupFormValues = z.infer<typeof staseGroupSchema>;

/**
 * Validator for Stase Assessment Template Editing
 */
export const staseTemplateBaseSchema = z.object({
  name: z.string().min(1, 'Nama template harus diisi'),
  weight: z.number().min(0).max(100),
});

export type StaseTemplateEditFormValues = z.infer<typeof staseTemplateBaseSchema>;

/**
 * Validator for Stase Assessment Template Creation
 */
export const staseTemplateSchema = staseTemplateBaseSchema.extend({
  courseOfferingId: z.string().min(1, 'Mata kuliah harus dipilih'),
});

export type StaseTemplateFormValues = z.infer<typeof staseTemplateSchema>;
