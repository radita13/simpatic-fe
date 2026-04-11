import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { lecturerSchema, LecturerFormValues } from '@/validators/lecturer';
import { createLecturerAction, updateLecturerAction } from '@/app/actions/admin/lecturer';
import { Lecturer } from '@/types/lecturer';
import { toast } from 'sonner';

export function useAddLecturerForm() {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const form = useForm<LecturerFormValues>({
    resolver: zodResolver(lecturerSchema),
    defaultValues: {
      name: '',
      email: '',
      lecturerCode: '',
    },
  });

  const handleOpenChange = (val: boolean) => {
    setOpen(val);
    if (!val) form.reset();
  };

  const onSubmit = (data: LecturerFormValues) => {
    startTransition(async () => {
      const result = await createLecturerAction(data);
      if (result.success) {
        toast.success(result.message);
        form.reset();
        setOpen(false);
      } else {
        toast.error(result.message);
      }
    });
  };

  return {
    open,
    setOpen: handleOpenChange,
    isPending,
    form,
    onSubmit: form.handleSubmit(onSubmit),
  };
}

export function useEditLecturerForm(lecturer: Lecturer) {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const form = useForm<LecturerFormValues>({
    resolver: zodResolver(lecturerSchema),
    defaultValues: {
      name: lecturer.name,
      email: lecturer.email,
      lecturerCode: lecturer.lecturerCode,
    },
  });

  const handleOpenChange = (val: boolean) => {
    setOpen(val);
    if (!val) {
      form.reset({
        name: lecturer.name,
        email: lecturer.email,
        lecturerCode: lecturer.lecturerCode,
      });
    }
  };

  const onSubmit = (data: LecturerFormValues) => {
    startTransition(async () => {
      const result = await updateLecturerAction(lecturer.id, data);
      if (result.success) {
        toast.success(result.message);
        setOpen(false);
      } else {
        toast.error(result.message);
      }
    });
  };

  return {
    open,
    setOpen: handleOpenChange,
    isPending,
    form,
    onSubmit: form.handleSubmit(onSubmit),
  };
}
