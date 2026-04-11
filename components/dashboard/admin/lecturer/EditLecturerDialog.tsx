'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useEditLecturerForm } from '@/hooks/admin/lecturer/useLecturerForm';
import { Lecturer } from '@/types/lecturer';

interface EditLecturerDialogProps {
  lecturer: Lecturer;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function EditLecturerDialog({
  lecturer,
  open,
  onOpenChange,
}: EditLecturerDialogProps) {
  const { isPending, form, onSubmit } = useEditLecturerForm(lecturer);

  const {
    register,
    formState: { errors },
  } = form;

  const handleOpenChange = (val: boolean) => {
    onOpenChange(val);
    if (!val) {
      form.reset({
        name: lecturer.name,
        email: lecturer.email,
        lecturerCode: lecturer.lecturerCode,
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className='max-w-md gap-0 overflow-hidden p-0 sm:rounded-2xl'>
        <DialogHeader className='bg-slate-50 px-6 py-5 pb-5'>
          <DialogTitle className='text-xl font-black tracking-tight text-slate-900'>
            Ubah Data Dosen
          </DialogTitle>
          <DialogDescription className='mt-1.5 text-sm font-medium text-slate-500'>
            Perbarui informasi nama, email, atau NIK untuk dosen ini.
          </DialogDescription>
        </DialogHeader>

        <form
          onSubmit={(e) => {
            onSubmit(e);
            if (form.formState.isValid && !isPending) {
              onOpenChange(false);
            }
          }}
        >
          <div className='flex flex-col gap-5 px-6 py-6'>
            <div className='space-y-2.5'>
              <Label htmlFor='edit-name' className='text-xs font-bold text-slate-700 uppercase'>
                Nama Dosen <span className='text-red-500'>*</span>
              </Label>
              <Input
                id='edit-name'
                placeholder='Masukkan nama lengkap dosen'
                className='h-11 border-slate-200 bg-slate-50/50 shadow-xs focus-visible:ring-blue-600'
                {...register('name')}
                disabled={isPending}
              />
              {errors.name && (
                <p className='text-sm font-semibold text-red-500'>{errors.name.message}</p>
              )}
            </div>

            <div className='space-y-2.5'>
              <Label htmlFor='edit-email' className='text-xs font-bold text-slate-700 uppercase'>
                Email <span className='text-red-500'>*</span>
              </Label>
              <Input
                id='edit-email'
                type='email'
                placeholder='dosen@universitas.ac.id'
                className='h-11 border-slate-200 bg-slate-50/50 shadow-xs focus-visible:ring-blue-600'
                {...register('email')}
                disabled={isPending}
              />
              {errors.email && (
                <p className='text-sm font-semibold text-red-500'>{errors.email.message}</p>
              )}
            </div>

            <div className='space-y-2.5'>
              <Label
                htmlFor='edit-lecturerCode'
                className='text-xs font-bold text-slate-700 uppercase'
              >
                Kode Dosen / NIK <span className='text-red-500'>*</span>
              </Label>
              <Input
                id='edit-lecturerCode'
                placeholder='Contoh: LECT-001 / NIK'
                className='h-11 border-slate-200 bg-slate-50/50 shadow-xs focus-visible:ring-blue-600'
                {...register('lecturerCode')}
                disabled={isPending}
              />
              {errors.lecturerCode && (
                <p className='text-sm font-semibold text-red-500'>{errors.lecturerCode.message}</p>
              )}
            </div>
          </div>

          <div className='flex items-center justify-end gap-3 border-t border-slate-100 bg-slate-50/50 p-6'>
            <DialogClose asChild>
              <Button
                type='button'
                variant='outline'
                className='h-11 cursor-pointer px-6 font-semibold'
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
