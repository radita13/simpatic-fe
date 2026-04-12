'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { 
  createCourseOfferingService, 
  assignLecturerToOfferingService, 
  assignClassToOfferingService,
  removeLecturerFromOfferingService
} from '@/services/admin/course-offering.service';

export function useCourseOffering() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [open, setOpen] = useState(false);

  const createOffering = async (token: string, data: { courseId: string; academicPeriodId: string }) => {
    startTransition(async () => {
      try {
        await createCourseOfferingService(token, data);
        toast.success('Penawaran mata kuliah berhasil dibuat');
        setOpen(false);
        router.refresh();
      } catch (error: unknown) {
        toast.error(error instanceof Error ? error.message : 'Gagal membuat penawaran');
      }
    });
  };

  const assignLecturer = async (token: string, data: { courseOfferingId: string; lecturerId: string; isPic: boolean }) => {
    startTransition(async () => {
      try {
        await assignLecturerToOfferingService(token, data);
        toast.success('Dosen PIC berhasil ditugaskan');
        router.refresh();
      } catch (error: unknown) {
        toast.error(error instanceof Error ? error.message : 'Gagal menugaskan dosen');
      }
    });
  };

  const assignClass = async (token: string, data: { courseOfferingId: string; classId: string }) => {
    startTransition(async () => {
      try {
        await assignClassToOfferingService(token, data);
        toast.success('Kelas berhasil didaftarkan');
        router.refresh();
      } catch (error: unknown) {
        toast.error(error instanceof Error ? error.message : 'Gagal mendaftarkan kelas');
      }
    });
  };

  const removeLecturer = async (token: string, offeringId: string, lecturerId: string) => {
    startTransition(async () => {
      try {
        await removeLecturerFromOfferingService(token, offeringId, lecturerId);
        toast.success('Dosen berhasil dihapus dari tim');
        router.refresh();
      } catch (error: unknown) {
        toast.error(error instanceof Error ? error.message : 'Gagal menghapus dosen');
      }
    });
  };

  return {
    open,
    setOpen,
    isPending,
    createOffering,
    assignLecturer,
    assignClass,
    removeLecturer,
  };
}
