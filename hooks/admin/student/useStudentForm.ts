import { useState, useTransition, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  studentSchema,
  editStudentSchema,
  StudentFormValues,
  EditStudentFormValues,
} from '@/validators/student';
import { createStudentAction, updateStudentAction } from '@/app/actions/admin/student';
import { Student, AcademicPeriod } from '@/types/student';
import { toast } from 'sonner';

export function useAddStudentForm(academicPeriods: AcademicPeriod[]) {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const activePeriod = academicPeriods?.find((p) => p.isActive)?.id;

  const form = useForm<StudentFormValues>({
    resolver: zodResolver(studentSchema),
    defaultValues: {
      status: 'AKTIF',
    },
  });

  useEffect(() => {
    if (activePeriod) {
      form.setValue('academicPeriodId', activePeriod);
    }
  }, [activePeriod, form, form.setValue]);

  const handleOpenChange = (val: boolean) => {
    setOpen(val);
    if (!val) form.reset();
  };

  const onSubmit = (data: StudentFormValues) => {
    startTransition(async () => {
      const result = await createStudentAction(data);
      if (result.success) {
        toast.success(result.message);
        form.reset();
        setOpen(false);
      } else {
        toast.error(result.message);
      }
    });
  };

  return {
    open,
    setOpen: handleOpenChange,
    isPending,
    form,
    onSubmit: form.handleSubmit(onSubmit),
  };
}

export function useEditStudentForm(student: Student) {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const form = useForm<EditStudentFormValues>({
    resolver: zodResolver(editStudentSchema),
    defaultValues: {
      nim: student.nim,
      name: student.name,
      email: student.email,
      prodi: student.prodi,
      status: student.status,
    },
  });

  const handleOpenChange = (val: boolean) => {
    setOpen(val);
    if (!val) {
      form.reset({
        nim: student.nim,
        name: student.name,
        email: student.email,
        prodi: student.prodi,
        status: student.status,
      });
    }
  };

  const onSubmit = (data: EditStudentFormValues) => {
    startTransition(async () => {
      const result = await updateStudentAction(student.id, data);
      if (result.success) {
        toast.success(result.message);
        setOpen(false);
      } else {
        toast.error(result.message);
      }
    });
  };

  return {
    open,
    setOpen: handleOpenChange,
    isPending,
    form,
    onSubmit: form.handleSubmit(onSubmit),
  };
}
