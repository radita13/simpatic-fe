import { useState, useEffect } from 'react';
import { Network, Plus, Check, Loader2, Eye } from 'lucide-react';
import { toast } from 'sonner';
import { getEligibleClassesAction, assignStudentClassAction } from '@/app/actions/admin/plotting';
import { EligibleClass } from '@/types/plotting';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

interface Student {
  id: string;
  name: string;
  nim: string;
  prodi: string;
}

interface AssignClassDialogProps {
  student: Student;
  currentClassId?: string | null;
}

export default function AssignClassDialog({ student, currentClassId }: AssignClassDialogProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedClassId, setSelectedClassId] = useState<string | null>(currentClassId || null);
  const [isSaving, setIsSaving] = useState(false);
  const [prevCurrentClassId, setPrevCurrentClassId] = useState(currentClassId);

  if (currentClassId !== prevCurrentClassId) {
    setPrevCurrentClassId(currentClassId);
    setSelectedClassId(currentClassId || null);
  }

  const [eligibleClasses, setEligibleClasses] = useState<EligibleClass[]>([]);
  const [currentClassName, setCurrentClassName] = useState<string | null>(null);
  const [isLoadingClasses, setIsLoadingClasses] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const fetchClasses = async () => {
        setIsLoadingClasses(true);
        const res = await getEligibleClassesAction(student.id);
        if (res.success && res.data) {
          setEligibleClasses(res.data.eligibleClasses || []);
          setCurrentClassName(res.data.currentClass || null);
        } else {
          toast.error(res.message || 'Gagal mengambil data kelas');
        }
        setIsLoadingClasses(false);
      };

      fetchClasses();
    }
  }, [isOpen, student.id]);

  const handleSave = async () => {
    if (!selectedClassId) return;
    setIsSaving(true);

    const res = await assignStudentClassAction(student.id, selectedClassId);

    setIsSaving(false);

    if (res.success) {
      toast.success('Berhasil menyimpan plotting mahasiswa');
      setIsOpen(false);
    } else {
      toast.error(res.message || 'Gagal menyimpan plotting');
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button
          variant={currentClassId ? 'outline' : 'default'}
          className={`h-8 gap-2 rounded-lg px-3 text-xs font-bold transition-all ${
            currentClassId
              ? 'border-slate-200 text-slate-600 hover:bg-slate-50'
              : 'bg-blue-600 text-white shadow-md hover:bg-blue-700'
          }`}
        >
          {currentClassId ? <Eye className='size-3.5' /> : <Plus className='size-3.5' />}
          {currentClassId ? 'Detail' : 'Plot Kelas'}
        </Button>
      </DialogTrigger>

      <DialogContent className='max-w-md overflow-hidden rounded-3xl p-0 sm:rounded-[2rem]'>
        {/* Header */}
        <div className='relative overflow-hidden bg-linear-to-b from-blue-50/50 to-transparent px-8 pt-8 pb-4 text-center'>
          <div className='mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl bg-blue-100/50 shadow-inner'>
            <Network className='size-7 text-blue-600' />
          </div>
          <DialogTitle className='text-xl font-bold tracking-tight text-slate-900'>
            {currentClassId ? 'Detail Plotting Mahasiswa' : 'Assign Mahasiswa ke Kelas'}
          </DialogTitle>
          <DialogDescription className='mt-2 text-sm font-medium text-slate-500'>
            {currentClassId
              ? 'Informasi detail mengenai penempatan kelas mahasiswa.'
              : 'Pilih kelas untuk ditugaskan kepada mahasiswa terkait.'}
          </DialogDescription>
        </div>

        {/* Form Content */}
        <div className='space-y-6 px-8 pb-8'>
          {/* Student Banner Info */}
          <div className='rounded-2xl border border-slate-200 bg-slate-50/50 p-4'>
            <p className='text-xs font-bold text-slate-400'>Mahasiswa Terpilih:</p>
            <div className='mt-1 flex items-center justify-between'>
              <div>
                <p className='font-bold text-slate-900'>{student.name}</p>
                <p className='text-xs font-medium text-slate-500'>{student.nim}</p>
              </div>
              <div className='flex items-center justify-center rounded-lg border border-slate-200 bg-white px-2.5 py-1 shadow-sm'>
                <span className='text-[10px] font-black text-slate-600 uppercase'>
                  {student.prodi.replace('_', ' ')}
                </span>
              </div>
            </div>
          </div>

          <div className='space-y-3'>
            {currentClassId ? (
              <div className='space-y-3'>
                <label className='text-sm font-bold text-slate-700'>Kelas Saat Ini</label>
                <div className='flex items-center justify-between rounded-xl border border-green-200 bg-green-50/50 p-4'>
                  <div className='flex items-center gap-3'>
                    <div className='flex size-10 items-center justify-center rounded-lg bg-green-100'>
                      <Check className='size-5 text-green-600' />
                    </div>
                    <div>
                      <p className='text-sm font-bold text-green-900'>
                        {isLoadingClasses ? 'Memuat...' : currentClassName || 'Terdata'}
                      </p>
                      <p className='text-[10px] font-bold tracking-wider text-green-600 uppercase'>
                        SUDAH DIPLOT
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <>
                <label className='text-sm font-bold text-slate-700'>
                  Pilih Kelas Tersedia <span className='text-red-500'>*</span>
                </label>

                <div className='grid gap-2'>
                  {isLoadingClasses ? (
                    <div className='flex h-20 items-center justify-center rounded-xl border border-dashed border-slate-200'>
                      <Loader2 className='size-5 animate-spin text-slate-400' />
                      <span className='ml-2 text-sm font-medium text-slate-500'>
                        Memuat kelas...
                      </span>
                    </div>
                  ) : eligibleClasses.length > 0 ? (
                    eligibleClasses.map((cls) => (
                      <div
                        key={cls.id}
                        onClick={() => setSelectedClassId(cls.id)}
                        className={`relative flex cursor-pointer items-center justify-between rounded-xl border p-4 transition-all ${
                          selectedClassId === cls.id
                            ? 'border-blue-600 bg-blue-50/50 shadow-sm'
                            : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        <span
                          className={`text-sm font-bold ${
                            selectedClassId === cls.id ? 'text-blue-700' : 'text-slate-700'
                          }`}
                        >
                          {cls.name}
                        </span>

                        {selectedClassId === cls.id && (
                          <div className='flex size-5 items-center justify-center rounded-full bg-blue-600'>
                            <Check className='size-3 text-white' />
                          </div>
                        )}
                      </div>
                    ))
                  ) : (
                    <div className='flex h-20 items-center justify-center rounded-xl border border-dashed border-slate-200'>
                      <span className='text-sm font-medium text-slate-500'>
                        Tidak ada kelas yang tersedia untuk prodi ini.
                      </span>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>

          {/* Action Buttons */}
          <div className='flex items-center gap-3 pt-2'>
            {currentClassId ? (
              <Button
                type='button'
                onClick={() => setIsOpen(false)}
                className='h-12 flex-1 rounded-xl bg-slate-900 font-bold text-white shadow-lg shadow-slate-200 transition-all hover:bg-slate-800'
              >
                Tutup
              </Button>
            ) : (
              <>
                <Button
                  type='button'
                  variant='outline'
                  onClick={() => setIsOpen(false)}
                  className='h-12 flex-1 rounded-xl border-slate-200 font-bold text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  disabled={isSaving}
                >
                  Batal
                </Button>
                <Button
                  onClick={handleSave}
                  disabled={isSaving || !selectedClassId}
                  className='h-12 flex-1 rounded-xl bg-blue-600 px-8 font-bold text-white shadow-lg shadow-blue-200 transition-all hover:bg-blue-700'
                >
                  {isSaving ? (
                    <>
                      <Loader2 className='mr-2 size-4 animate-spin' />
                      Menyimpan...
                    </>
                  ) : (
                    'Simpan Plotting'
                  )}
                </Button>
              </>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
