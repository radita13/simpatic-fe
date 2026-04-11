'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Pencil } from 'lucide-react';
import { useUpdatePcesTemplateForm } from '@/hooks/admin/pces/usePcesTemplate';

interface EditPcesTemplateDialogProps {
  template: {
    id: string;
    name: string;
    description?: string | null;
    minScore: number;
  };
}

export default function EditPcesTemplateDialog({ template }: EditPcesTemplateDialogProps) {
  const { form, open, setOpen, isPending, onSubmit } = useUpdatePcesTemplateForm(
    template.id,
    {
      name: template.name,
      description: template.description || '',
      minScore: template.minScore,
    }
  );

  const {
    register,
    formState: { errors },
  } = form;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          size='icon'
          variant='ghost'
          className='size-9 cursor-pointer rounded-lg bg-amber-50 text-amber-600 hover:bg-amber-100 hover:text-amber-700'
          title='Edit Template'
        >
          <Pencil className='size-5' />
        </Button>
      </DialogTrigger>
      <DialogContent className='max-h-[90vh] max-w-xl gap-0 overflow-y-auto p-0 sm:rounded-2xl'>
        <DialogHeader className='flex flex-row items-center justify-between border-b border-slate-100 bg-slate-50/50 p-6'>
          <DialogTitle className='flex items-center gap-3 text-lg font-black tracking-tight text-slate-900 uppercase'>
            <div className='flex size-8 shrink-0 items-center justify-center rounded-md bg-amber-50 text-amber-600'>
              <Pencil className='size-5 stroke-[2.5]' />
            </div>
            Edit Template PCES
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={onSubmit}>
          <div className='flex flex-col gap-5 px-6 py-6'>
            <div className='space-y-2.5'>
              <Label htmlFor={`name-${template.id}`} className='text-xs font-bold text-slate-700 uppercase'>
                Nama Template SOP <span className='text-red-500'>*</span>
              </Label>
              <Input
                id={`name-${template.id}`}
                placeholder='Contoh: SOP Injeksi Intramuskular'
                className='h-11 border-slate-200 bg-slate-50/50 shadow-xs focus-visible:ring-blue-600'
                {...register('name')}
                disabled={isPending}
              />
              {errors.name && (
                <p className='text-sm font-semibold text-red-500'>{errors.name.message}</p>
              )}
            </div>

            <div className='space-y-2.5'>
              <Label htmlFor={`description-${template.id}`} className='text-xs font-bold text-slate-700 uppercase'>
                Deskripsi
              </Label>
              <Input
                id={`description-${template.id}`}
                placeholder='Masukkan deskripsi singkat template'
                className='h-11 border-slate-200 bg-slate-50/50 shadow-xs focus-visible:ring-blue-600'
                {...register('description')}
                disabled={isPending}
              />
            </div>

            <div className='space-y-2.5'>
              <Label htmlFor={`minScore-${template.id}`} className='text-xs font-bold text-slate-700 uppercase'>
                Batas Nilai Lulus (0-100)
              </Label>
              <Input
                id={`minScore-${template.id}`}
                type='number'
                step='0.1'
                className='h-11 border-slate-200 bg-slate-50/50 shadow-xs focus-visible:ring-blue-600'
                {...register('minScore', { valueAsNumber: true })}
                disabled={isPending}
              />
              {errors.minScore && (
                <p className='text-sm font-semibold text-red-500'>{errors.minScore.message}</p>
              )}
            </div>
          </div>

          <div className='flex items-center justify-end gap-3 border-t border-slate-100 bg-slate-50/50 p-6'>
            <DialogClose asChild>
              <Button
                type='button'
                variant='outline'
                className='h-11 cursor-pointer px-6 font-semibold'
                disabled={isPending}
              >
                Batal
              </Button>
            </DialogClose>
            <Button
              type='submit'
              className='h-11 cursor-pointer bg-blue-600 px-6 font-bold text-white shadow-sm hover:bg-blue-700'
              disabled={isPending}
            >
              {isPending ? 'Menyimpan...' : 'Simpan Perubahan'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
