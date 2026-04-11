'use client'

import { useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { 
  pcesCategorySchema, 
  pcesIndicatorSchema,
  PcesCategoryFormValues,
  PcesIndicatorFormValues 
} from '@/validators/pces';
import { 
  addPcesCategoryAction, 
  updatePcesCategoryAction,
  deletePcesCategoryAction,
  addPcesIndicatorAction,
  updatePcesIndicatorAction,
  deletePcesIndicatorAction
} from '@/app/actions/admin/pces';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

export function usePcesDetail(templateId: string) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const categoryForm = useForm<PcesCategoryFormValues>({
    resolver: zodResolver(pcesCategorySchema),
    defaultValues: { name: '', description: '' },
  });

  const indicatorForm = useForm<PcesIndicatorFormValues>({
    resolver: zodResolver(pcesIndicatorSchema),
    defaultValues: { description: '' },
  });

  const onAddCategory = async (values: PcesCategoryFormValues) => {
    startTransition(async () => {
      const result = await addPcesCategoryAction(templateId, values);
      if (result.success) {
        toast.success(result.message);
        categoryForm.reset();
        router.refresh();
      } else {
        toast.error(result.message);
      }
    });
  };

  const onUpdateCategory = async (categoryId: string, values: PcesCategoryFormValues) => {
    startTransition(async () => {
      const result = await updatePcesCategoryAction(templateId, categoryId, values);
      if (result.success) {
        toast.success(result.message);
        router.refresh();
      } else {
        toast.error(result.message);
      }
    });
  };

  const onDeleteCategory = async (categoryId: string) => {
    startTransition(async () => {
      const result = await deletePcesCategoryAction(templateId, categoryId);
      if (result.success) {
        toast.success(result.message);
        router.refresh();
      } else {
        toast.error(result.message);
      }
    });
  };

  const onAddIndicator = async (categoryId: string, values: PcesIndicatorFormValues) => {
    startTransition(async () => {
      const result = await addPcesIndicatorAction(templateId, categoryId, values);
      if (result.success) {
        toast.success(result.message);
        indicatorForm.reset();
        router.refresh();
      } else {
        toast.error(result.message);
      }
    });
  };

  const onUpdateIndicator = async (indicatorId: string, values: PcesIndicatorFormValues) => {
    startTransition(async () => {
      const result = await updatePcesIndicatorAction(templateId, indicatorId, values);
      if (result.success) {
        toast.success(result.message);
        router.refresh();
      } else {
        toast.error(result.message);
      }
    });
  };

  const onDeleteIndicator = async (indicatorId: string) => {
    startTransition(async () => {
      const result = await deletePcesIndicatorAction(templateId, indicatorId);
      if (result.success) {
        toast.success(result.message);
        router.refresh();
      } else {
        toast.error(result.message);
      }
    });
  };

  return {
    categoryForm,
    indicatorForm,
    isPending,
    onAddCategory: categoryForm.handleSubmit(onAddCategory),
    onUpdateCategory: (id: string) => categoryForm.handleSubmit((v) => onUpdateCategory(id, v)),
    onDeleteCategory,
    onAddIndicator: (categoryId: string) => indicatorForm.handleSubmit((values) => onAddIndicator(categoryId, values)),
    onUpdateIndicator: (id: string) => indicatorForm.handleSubmit((v) => onUpdateIndicator(id, v)),
    onDeleteIndicator,
  };
}
