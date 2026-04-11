'use client';

import { Loader2, BookOpen } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { StaseAssessmentTemplate } from '@/types/stase';
import { useManageAspects } from '@/hooks/stase/useManageAspects';
import AspectItem from './AspectItem';
import AddAspectForm from './AddAspectForm';

interface ManageAspectsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  template: StaseAssessmentTemplate;
  onSuccess?: () => void;
}

export default function ManageAspectsDialog({
  open,
  onOpenChange,
  template: initialTemplate,
  onSuccess,
}: ManageAspectsDialogProps) {
  const {
    template,
    isLoading,
    isActionLoading,
    addAspect,
    updateAspect,
    deleteAspect,
    addSubIndicator,
    updateSubIndicator,
    deleteSubIndicator,
  } = useManageAspects(initialTemplate, open);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='gap-0 overflow-hidden rounded-2xl border-none p-0 shadow-2xl sm:max-w-5xl'>
        <DialogHeader className='border-b border-slate-100 bg-slate-50/50 px-6 py-6'>
          <div className='flex items-center justify-between'>
            <div className='flex items-center gap-3'>
              <div className='flex size-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 backdrop-blur-sm'>
                <BookOpen className='size-5' />
              </div>
              <div>
                <DialogTitle className='text-xl font-black tracking-tight text-slate-900 uppercase'>
                  Kelola Detail Instrumen
                </DialogTitle>
                <p className='text-xs font-medium text-slate-500'>
                  Konfigurasi aspek dan sub-indikator penilaian untuk {template.name}
                </p>
              </div>
            </div>
          </div>
        </DialogHeader>

        <div className='flex max-h-[75vh] flex-col overflow-hidden bg-white'>
          <div className='scrollbar-thin scrollbar-thumb-slate-200 scrollbar-track-transparent flex-1 overflow-y-auto p-6'>
            {isLoading ? (
              <div className='flex h-64 flex-col items-center justify-center'>
                <Loader2 className='mb-2 size-10 animate-spin text-blue-100' />
                <p className='text-sm font-bold text-slate-400 uppercase italic'>
                  Menyinkronkan data...
                </p>
              </div>
            ) : (
              <div className='space-y-8'>
                {/* Aspek List */}
                <div className='space-y-6'>
                  {template.aspects?.map((aspect) => (
                    <AspectItem
                      key={aspect.id}
                      aspect={aspect}
                      isActionLoading={isActionLoading}
                      onUpdateAspect={updateAspect}
                      onDeleteAspect={deleteAspect}
                      onAddSub={addSubIndicator}
                      onUpdateSub={updateSubIndicator}
                      onDeleteSub={deleteSubIndicator}
                    />
                  ))}
                </div>

                {/* Add New Aspect Form */}
                <AddAspectForm onAdd={addAspect} isActionLoading={isActionLoading} />
              </div>
            )}
          </div>

          <div className='flex items-center justify-between border-t border-slate-100 bg-slate-50/50 p-6'>
            <div className='flex items-center gap-4'>
              <div className='flex flex-col text-left'>
                <span className='text-[10px] font-black tracking-widest text-slate-400 uppercase transition-colors group-hover:text-blue-600'>
                  Total Aspek Terdaftar
                </span>
                <span className='text-xl font-black text-slate-800'>
                  {template.aspects?.length || 0} Kategori
                </span>
              </div>
            </div>
            <div className='flex items-center gap-3'>
              <DialogClose asChild>
                <Button variant='outline' className='h-11 cursor-pointer px-6 font-semibold'>
                  Tutup
                </Button>
              </DialogClose>
              <Button
                className='h-11 cursor-pointer rounded-md bg-slate-800 px-8 font-bold tracking-tight text-white shadow-lg transition-all hover:bg-slate-900 active:scale-95'
                onClick={() => {
                  onSuccess?.();
                  onOpenChange(false);
                }}
              >
                Simpan
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
