'use client';

import { useState, useEffect } from 'react';
import { Loader2, Search, UserPlus, Users, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { addGroupMemberAction, getEligibleStudentsAction } from '@/app/actions/admin/stase';
import { Student } from '@/types/student';
import { StaseGroup } from '@/types/stase';

interface StudentPlottingDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  group: StaseGroup;
  staseId: string;
}

export default function StudentPlottingDialog({
  open,
  onOpenChange,
  group,
  staseId,
}: StudentPlottingDialogProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [students, setStudents] = useState<Student[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isActionLoading, setIsActionLoading] = useState<string | null>(null);

  // Fetch eligible students when dialog opens
  useEffect(() => {
    async function fetchStudents() {
      if (!open) return;
      setIsLoading(true);
      try {
        const result = await getEligibleStudentsAction(staseId);
        if (result.success) {
          setStudents(result.data);
        } else {
          toast.error(result.message);
        }
      } catch {
        toast.error('Gagal memuat daftar mahasiswa');
      } finally {
        setIsLoading(false);
      }
    }
    fetchStudents();
  }, [open, staseId]);

  const filteredStudents = students.filter(
    (s) => s.name.toLowerCase().includes(searchTerm.toLowerCase()) || s.nim.includes(searchTerm),
  );

  const handleAddMember = async (studentId: string) => {
    setIsActionLoading(studentId);
    try {
      const result = await addGroupMemberAction(staseId, group.id, studentId);
      if (result.success) {
        toast.success(result.message);
        // Remove from local list to avoid double plotting
        setStudents((prev) => prev.filter((s) => s.id !== studentId));
      } else {
        toast.error(result.message);
      }
    } catch {
      toast.error('Terjadi kesalahan saat menambah mahasiswa');
    } finally {
      setIsActionLoading(null);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='max-w-xl gap-0 overflow-hidden rounded-3xl border-none p-0 shadow-2xl'>
        <DialogHeader className='bg-blue-600 px-6 py-6 text-white'>
          <div className='flex items-center justify-between'>
            <div className='flex items-center gap-3'>
              <div className='flex size-10 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm'>
                <Users className='size-5 text-white' />
              </div>
              <div>
                <DialogTitle className='text-xl font-black tracking-tight text-white uppercase'>
                  Plotting Mahasiswa
                </DialogTitle>
                <p className='text-xs font-medium text-blue-100'>
                  Tambahkan mahasiswa ke kelompok {group.name}
                </p>
              </div>
            </div>
          </div>
        </DialogHeader>

        <div className='flex flex-col gap-0 bg-white'>
          {/* Search Header */}
          <div className='border-b border-slate-100 p-6'>
            <div className='relative'>
              <Search className='absolute top-3 left-3 size-5 text-slate-400' />
              <Input
                placeholder='Cari Mahasiswa (Nama atau NIM)...'
                className='h-11 border-slate-200 bg-slate-50/50 pl-10 focus:bg-white focus:ring-blue-600'
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className='mt-3 flex items-center gap-2 px-1'>
              <AlertCircle className='size-5 text-amber-500' />
              <p className='text-[12px] font-bold text-slate-500'>
                Daftar ini hanya menampilkan mahasiswa yang telah lulus Pra-Klinik dan belum
                memiliki kelompok di stase ini.
              </p>
            </div>
          </div>

          {/* Student List */}
          <div className='max-h-[400px] overflow-y-auto px-6 py-2'>
            {isLoading ? (
              <div className='flex flex-col items-center justify-center py-20'>
                <Loader2 className='mb-2 size-8 animate-spin text-blue-500' />
                <p className='text-sm font-bold text-slate-400 italic'>
                  Memuat daftar mahasiswa...
                </p>
              </div>
            ) : filteredStudents.length === 0 ? (
              <div className='flex flex-col items-center justify-center py-20 text-center'>
                <Search className='mb-2 size-10 text-slate-200' />
                <p className='text-sm font-bold text-slate-400'>
                  {searchTerm
                    ? 'Mahasiswa tidak ditemukan'
                    : 'Tidak ada mahasiswa yang memenuhi kriteria plotting'}
                </p>
              </div>
            ) : (
              <div className='divide-y divide-slate-50'>
                {filteredStudents.map((student) => (
                  <div key={student.id} className='flex items-center justify-between py-4'>
                    <div className='flex items-center gap-4'>
                      <div className='flex size-10 items-center justify-center rounded-xl bg-slate-100 text-sm font-black text-slate-400 uppercase'>
                        {student.name.charAt(0)}
                      </div>
                      <div className='flex flex-col'>
                        <span className='text-sm leading-none font-black text-slate-900'>
                          {student.name}
                        </span>
                        <span className='mt-1 text-[10px] font-black tracking-widest text-slate-400 uppercase'>
                          NIM: {student.nim}
                        </span>
                      </div>
                    </div>
                    <Button
                      size='sm'
                      className='h-9 cursor-pointer rounded-lg bg-blue-50 px-4 text-[10px] font-black text-blue-700 uppercase transition-all hover:bg-blue-600 hover:text-white disabled:bg-slate-100 disabled:text-slate-400'
                      disabled={isActionLoading === student.id}
                      onClick={() => handleAddMember(student.id)}
                    >
                      {isActionLoading === student.id ? (
                        <Loader2 className='size-3.5 animate-spin' />
                      ) : (
                        <>
                          <UserPlus className='mr-1.5 size-3.5' />
                          Plot ke Kelompok
                        </>
                      )}
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer Info */}
          <div className='mt-auto border-t border-slate-100 bg-slate-50 px-6 py-4'>
            <div className='flex items-center justify-between'>
              <span className='text-[10px] font-black text-slate-400 uppercase italic'>
                {filteredStudents.length} Mahasiswa Tersedia
              </span>
              <Button
                onClick={() => onOpenChange(false)}
                className='hover-text-white h-11 cursor-pointer bg-blue-600 px-6 font-bold text-white hover:bg-blue-700'
              >
                Selesai
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
