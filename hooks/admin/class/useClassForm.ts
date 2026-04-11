import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { classSchema, ClassFormValues } from '@/validators/class';
import { createClassAction, updateClassAction, deleteClassAction } from '@/app/actions/admin/class';
import { Class } from '@/types/class';

export function useAddClassForm() {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const form = useForm<ClassFormValues>({
    resolver: zodResolver(classSchema),
    defaultValues: {
      name: '',
      year: new Date().getFullYear(),
      prodi: '',
    },
  });

  const onSubmit = form.handleSubmit((data) => {
    startTransition(async () => {
      const result = await createClassAction(data);
      
      if (result?.success) {
        toast.success(`Kelas ${data.name} berhasil ditambahkan!`);
        setOpen(false);
        form.reset();
      } else {
        toast.error(result?.error || 'Gagal menambahkan kelas');
      }
    });
  });

  return { form, open, setOpen, isPending, onSubmit };
}

export function useEditClassForm(cls: Class | null, initialOpen: boolean, onOpenChange: (open: boolean) => void) {
  const [isPending, startTransition] = useTransition();

  const form = useForm<ClassFormValues>({
    resolver: zodResolver(classSchema),
    defaultValues: {
      name: cls?.name || '',
      year: cls?.year || new Date().getFullYear(),
      prodi: cls?.prodi || '',
    },
    values: cls ? {
      name: cls.name,
      year: cls.year,
      prodi: cls.prodi,
    } : undefined
  });

  const onSubmit = form.handleSubmit((data) => {
    if (!cls) return;

    startTransition(async () => {
      const result = await updateClassAction(cls.id, data);
      
      if (result?.success) {
        toast.success(`Kelas ${data.name} berhasil diperbarui!`);
        onOpenChange(false);
      } else {
        toast.error(result?.error || 'Gagal memperbarui kelas');
      }
    });
  });

  return { form, isPending, onSubmit };
}

export function useDeleteClassForm(cls: Class | null, onOpenChange: (open: boolean) => void) {
  const [isPending, startTransition] = useTransition();

  const onSubmit = () => {
    if (!cls) return;

    startTransition(async () => {
      const result = await deleteClassAction(cls.id);
      
      if (result?.success) {
        toast.success(`Kelas ${cls.name} berhasil dihapus.`);
        onOpenChange(false);
      } else {
        toast.error(result?.error || 'Gagal menghapus kelas');
      }
    });
  };

  return { isPending, onSubmit };
}
