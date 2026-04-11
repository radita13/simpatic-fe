'use client';

import { useState } from 'react';
import { CourseOffering } from '@/types/course';
import { Course } from '@/types/course';
import { Lecturer } from '@/types/lecturer';
import { AcademicPeriod } from '@/types/student';
import { Class } from '@/types/class';
import CourseOfferingTable from '@/components/dashboard/admin/course/course-offering/CourseOfferingTable';
import AddCourseOfferingDialog from '@/components/dashboard/admin/course/course-offering/AddCourseOfferingDialog';
import AssignLecturerDialog from '@/components/dashboard/admin/course/course-offering/AssignLecturerDialog';
import AssignClassDialog from '@/components/dashboard/admin/course/course-offering/AssignClassDialog';

interface CourseOfferingPageContentProps {
  initialData: { data: CourseOffering[]; meta: Record<string, unknown> };
  courses: Course[];
  lecturers: Lecturer[];
  periods: AcademicPeriod[];
  classes: Class[];
  token?: string;
  searchParams: { page: number; academicPeriodId?: string };
}

export default function CourseOfferingPageContent({
  initialData,
  courses,
  lecturers,
  periods,
  classes,
  token,
}: CourseOfferingPageContentProps) {
  const [selectedOffering, setSelectedOffering] = useState<CourseOffering | null>(null);
  const [isLecturerOpen, setIsLecturerOpen] = useState(false);
  const [isClassOpen, setIsClassOpen] = useState(false);

  const handleAssignLecturer = (offering: CourseOffering) => {
    setSelectedOffering(offering);
    setIsLecturerOpen(true);
  };

  const handleAssignClass = (offering: CourseOffering) => {
    setSelectedOffering(offering);
    setIsClassOpen(true);
  };

  return (
    <div className='font-primary flex flex-col gap-6'>
      <div className='flex w-full flex-col gap-4 sm:flex-row sm:items-end sm:justify-between'>
        <div>
          <h1 className='text-3xl font-black tracking-tight text-slate-900'>
            Offering Mata Kuliah
          </h1>
          <p className='mt-1 text-sm font-bold text-slate-500'>
            Kelola operasional mata kuliah per semester, penugasan dosen PIC, dan plotting kelas.
          </p>
        </div>
        <AddCourseOfferingDialog courses={courses} periods={periods} token={token || ''} />
      </div>

      <div>
        <CourseOfferingTable
          data={initialData?.data || []}
          onAssignLecturer={handleAssignLecturer}
          onAssignClass={handleAssignClass}
        />
      </div>

      {selectedOffering && (
        <>
          <AssignLecturerDialog
            offering={selectedOffering}
            lecturers={lecturers}
            open={isLecturerOpen}
            onOpenChange={setIsLecturerOpen}
            token={token || ''}
          />
          <AssignClassDialog
            offering={selectedOffering}
            classes={classes}
            open={isClassOpen}
            onOpenChange={setIsClassOpen}
            token={token || ''}
          />
        </>
      )}
    </div>
  );
}
