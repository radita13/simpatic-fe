import { z } from 'zod';

export const classSchema = z.object({
  name: z.string().min(2, "Nama Kelas wajib diisi (min. 2 karakter)"),
  year: z.number().int().min(2000, "Tahun harus valid").max(2100, "Tahun harus valid"),
  prodi: z.string().min(1, "Program studi wajib dipilih"),
});

export type ClassFormValues = z.infer<typeof classSchema>;
