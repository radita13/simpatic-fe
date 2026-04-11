import { Pencil } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';

interface EditSopDialogProps {
  initialDesc: string;
}

export default function EditSopDialog({ initialDesc }: EditSopDialogProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button className='cursor-pointer rounded-md bg-gray-300/50 p-2 text-amber-600 transition-colors hover:text-amber-400'>
          <Pencil className='size-5' />
        </button>
      </DialogTrigger>
      <DialogContent className='gap-0 overflow-hidden rounded-xl border border-slate-200 p-0 sm:max-w-[500px]'>
        <DialogHeader className='border-b border-slate-100 bg-slate-50/50 p-6'>
          <DialogTitle className='flex items-center gap-3 text-lg font-black tracking-tight text-slate-900 uppercase'>
            <div className='flex size-8 shrink-0 items-center justify-center rounded-md bg-amber-50 text-amber-600'>
              <Pencil className='size-5 stroke-[2.5]' />
            </div>
            Edit SOP Item
          </DialogTitle>
        </DialogHeader>

        <div className='flex flex-col gap-3 p-6'>
          <label htmlFor='edit-sop-desc' className='text-sm font-bold text-slate-700'>
            Deskripsi SOP <span className='text-red-500'>*</span>
          </label>
          <textarea
            id='edit-sop-desc'
            rows={4}
            defaultValue={initialDesc}
            className='w-full resize-none rounded-lg border border-slate-200 bg-white p-3 text-sm leading-relaxed text-slate-700 shadow-sm transition-colors placeholder:text-slate-400 focus:border-amber-600 focus:ring-1 focus:ring-amber-600 focus:outline-none'
            placeholder='Contoh: Petugas melakukan verifikasi berkas administrasi pemohon sesuai dengan checklist persyaratan.'
          />
        </div>

        <div className='flex items-center justify-end gap-3 p-6 pt-0'>
          <DialogClose asChild>
            <Button
              variant='outline'
              className='h-10 border-slate-200 px-5 font-bold text-slate-700 hover:bg-slate-50'
            >
              Batal
            </Button>
          </DialogClose>
          <Button className='h-10 bg-blue-600 px-6 font-bold shadow-sm hover:bg-blue-700'>
            Simpan
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
