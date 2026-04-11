'use client';

import { useState } from 'react';
import { Pencil, Loader2 } from 'lucide-react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { staseTemplateBaseSchema, type StaseTemplateEditFormValues } from '@/validators/stase';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { updateStaseTemplateAction } from '@/app/actions/admin/stase';
import { StaseAssessmentTemplate } from '@/types/stase';

interface EditTemplateDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  template: StaseAssessmentTemplate;
  onSuccess?: () => void;
}

export default function EditTemplateDialog({
  open,
  onOpenChange,
  template,
  onSuccess,
}: EditTemplateDialogProps) {
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<StaseTemplateEditFormValues>({
    resolver: zodResolver(staseTemplateBaseSchema),
    defaultValues: {
      name: template.name,
      weight: template.weight,
    },
  });

  const onSubmit: SubmitHandler<StaseTemplateEditFormValues> = async (values) => {
    setIsLoading(true);
    try {
      const result = await updateStaseTemplateAction(template.id, values);
      if (result.success) {
        toast.success(result.message);
        onSuccess?.();
        onOpenChange(false);
      } else {
        toast.error(result.message);
      }
    } catch {
      toast.error('Gagal memperbarui template');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='max-w-md gap-0 overflow-hidden rounded-2xl border-none p-0 shadow-2xl'>
        <DialogHeader className='border-b border-slate-100 bg-slate-50/50 px-6 py-6'>
          <div className='flex items-center justify-between'>
            <div className='flex items-center gap-3'>
              <div className='flex size-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600 backdrop-blur-sm'>
                <Pencil className='size-5' />
              </div>
              <div>
                <DialogTitle className='text-xl font-black tracking-tight text-slate-900 uppercase'>
                  Edit Template
                </DialogTitle>
              </div>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className='space-y-5 p-6'>
            <div className='space-y-2'>
              <Label htmlFor='edit-name' className='text-xs font-black text-slate-700 uppercase'>
                Nama Instrumen <span className='text-red-500'>*</span>
              </Label>
              <Input
                id='edit-name'
                className='h-11 border-slate-200 bg-slate-50/50 font-bold focus:bg-white focus:ring-amber-500'
                {...register('name')}
              />
              {errors.name && (
                <p className='text-[10px] font-bold text-red-500 uppercase italic'>
                  {errors.name.message}
                </p>
              )}
            </div>

            <div className='space-y-2'>
              <Label htmlFor='edit-weight' className='text-xs font-black text-slate-700 uppercase'>
                Bobot Nilai (%) <span className='text-red-500'>*</span>
              </Label>
              <Input
                id='edit-weight'
                type='number'
                min='0'
                max='100'
                className='h-11 border-slate-200 bg-slate-50/50 font-bold focus:bg-white focus:ring-amber-500'
                {...register('weight')}
              />
              {errors.weight && (
                <p className='text-[10px] font-bold text-red-500 uppercase italic'>
                  {errors.weight.message}
                </p>
              )}
            </div>
          </div>

          <div className='flex items-center justify-end gap-3 border-t border-slate-100 bg-slate-50/50 p-6'>
            <DialogClose asChild>
              <Button
                type='button'
                variant='outline'
                onClick={() => onOpenChange(false)}
                className='h-11 cursor-pointer px-6 font-semibold'
              >
                Batal
              </Button>
            </DialogClose>
            <Button
              type='submit'
              disabled={isLoading}
              className='h-11 cursor-pointer bg-amber-500 px-6 font-semibold text-white hover:bg-amber-600'
            >
              {isLoading && <Loader2 className='mr-2 size-4 animate-spin' />}
              Simpan Perubahan
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
