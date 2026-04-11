import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { academicPeriodSchema, AcademicPeriodFormValues } from '@/validators/academic';
import {
  createAcademicPeriodAction,
  updateAcademicPeriodAction,
} from '@/app/actions/admin/academic';
import { toast } from 'sonner';

interface UseAcademicPeriodFormProps {
  initialData?: AcademicPeriodFormValues & { id?: string };
}

export function useAcademicPeriodForm({ initialData }: UseAcademicPeriodFormProps = {}) {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const isEditing = !!initialData;

  const form = useForm<z.input<typeof academicPeriodSchema>>({
    resolver: zodResolver(academicPeriodSchema),
    defaultValues: initialData || {
      year: new Date().getFullYear(),
      semester: 1,
      isActive: true,
    },
  });

  const handleOpenChange = (val: boolean) => {
    setOpen(val);
    if (!val) {
      if (initialData) {
        form.reset(initialData);
      } else {
        form.reset();
      }
    }
  };

  const onSubmit = (data: z.input<typeof academicPeriodSchema>) => {
    startTransition(async () => {
      let result;
      if (isEditing && initialData.id) {
        result = await updateAcademicPeriodAction(initialData.id, data as AcademicPeriodFormValues);
      } else {
        result = await createAcademicPeriodAction(data as AcademicPeriodFormValues);
      }

      if (result.success) {
        toast.success(result.message);
        setOpen(false);
        if (!isEditing) {
          form.reset();
        }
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
