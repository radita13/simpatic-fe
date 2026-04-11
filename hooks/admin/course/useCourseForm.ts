import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { courseSchema, CourseFormValues } from '@/validators/course';
import { createCourseAction, updateCourseAction } from '@/app/actions/admin/course';
import { Course } from '@/types/course';
import { toast } from 'sonner';

export function useAddCourseForm() {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const form = useForm<CourseFormValues>({
    resolver: zodResolver(courseSchema),
    defaultValues: {
      code: '',
      name: '',
      description: '',
      coordinatorId: '',
      lecturerManualUrl: '',
      studentManualUrl: '',
    },
  });

  const handleOpenChange = (val: boolean) => {
    setOpen(val);
    if (!val) form.reset();
  };

  const onSubmit = (data: CourseFormValues) => {
    startTransition(async () => {
      const result = await createCourseAction(data);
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

export function useEditCourseForm(course: Course) {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const form = useForm<CourseFormValues>({
    resolver: zodResolver(courseSchema),
    defaultValues: {
      code: course.code,
      name: course.name,
      description: course.description || '',
      coordinatorId: course.coordinatorId || '',
      lecturerManualUrl: course.lecturerManualUrl || '',
      studentManualUrl: course.studentManualUrl || '',
    },
  });

  const handleOpenChange = (val: boolean) => {
    setOpen(val);
    if (!val) {
      form.reset({
        code: course.code,
        name: course.name,
        description: course.description || '',
        coordinatorId: course.coordinatorId || '',
        lecturerManualUrl: course.lecturerManualUrl || '',
        studentManualUrl: course.studentManualUrl || '',
      });
    }
  };

  const onSubmit = (data: CourseFormValues) => {
    startTransition(async () => {
      const result = await updateCourseAction(course.id, data);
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
