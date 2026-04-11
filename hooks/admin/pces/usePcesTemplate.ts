'use client';

import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { pcesTemplateSchema, PcesTemplateFormValues } from '@/validators/pces';
import { createPcesTemplateAction, updatePcesTemplateAction } from '@/app/actions/admin/pces';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

export function useAddPcesTemplateForm() {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const form = useForm<PcesTemplateFormValues>({
    resolver: zodResolver(pcesTemplateSchema),
    defaultValues: {
      name: '',
      description: '',
      courseOfferingId: '',
      minScore: 75,
    },
  });

  const onSubmit = async (values: PcesTemplateFormValues) => {
    startTransition(async () => {
      const result = await createPcesTemplateAction(values);

      if (result.success) {
        toast.success(result.message);
        setOpen(false);
        form.reset();
        router.refresh();
      } else {
        toast.error(result.message);
      }
    });
  };

  return {
    form,
    isPending,
    onSubmit: form.handleSubmit(onSubmit),
    open,
    setOpen,
  };
}

export function useUpdatePcesTemplateForm(
  templateId: string,
  initialValues: { name: string; description?: string; minScore: number }
) {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const form = useForm<PcesTemplateFormValues>({
    resolver: zodResolver(pcesTemplateSchema),
    defaultValues: {
      name: initialValues.name,
      description: initialValues.description || '',
      courseOfferingId: 'dummy-value', // Will not be sent in update
      minScore: initialValues.minScore,
    },
  });

  const onSubmit = async (values: PcesTemplateFormValues) => {
    startTransition(async () => {
      const result = await updatePcesTemplateAction(templateId, {
        name: values.name,
        description: values.description,
        minScore: values.minScore,
      });

      if (result.success) {
        toast.success(result.message);
        setOpen(false);
        router.refresh();
      } else {
        toast.error(result.message);
      }
    });
  };

  return {
    form,
    isPending,
    onSubmit: form.handleSubmit(onSubmit),
    open,
    setOpen,
  };
}

export function useDeletePcesTemplate() {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const deleteTemplate = (id: string, name: string) => {
    const isConfirmed = window.confirm(`Apakah Anda yakin ingin menghapus template "${name}"?
Seluruh kategori dan indikator di dalamnya akan ikut dihapus (soft-delete).`);

    if (!isConfirmed) return;

    startTransition(async () => {
      // Assuming deletePcesTemplateAction is imported
      const { deletePcesTemplateAction } = await import('@/app/actions/admin/pces');
      const result = await deletePcesTemplateAction(id);

      if (result.success) {
        toast.success(result.message);
        router.refresh();
      } else {
        toast.error(result.message);
      }
    });
  };

  return { deleteTemplate, isPending };
}
