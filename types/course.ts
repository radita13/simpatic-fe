import { Lecturer } from './lecturer';

export interface Course {
  id: string;
  code: string;
  name: string;
  description?: string | null;
  coordinatorId?: string | null;
  coordinator?: Lecturer | null;
  lecturerManualUrl?: string | null;
  studentManualUrl?: string | null;
  createdAt: string;
  updatedAt: string;
  deletedAt?: string | null;
}

export interface GetCoursesParams {
  page?: number;
  limit?: number;
  search?: string;
  deleted?: boolean;
}

export interface CourseFormData {
  code: string;
  name: string;
  description?: string | null;
  coordinatorId?: string | null;
  lecturerManualUrl?: string | null;
  studentManualUrl?: string | null;
}

export interface LecturerCourseOffering {
  id: string;
  lecturerId: string;
  courseOfferingId: string;
  isPic: boolean;
  lecturer: Lecturer;
}

export interface CourseOfferingClass {
  id: string;
  classId: string;
  courseOfferingId: string;
  class: {
    id: string;
    name: string;
  };
}

export interface CourseOffering {
  id: string;
  courseId: string;
  academicPeriodId: string;
  course: Course;
  academicPeriod: {
    id: string;
    year: number;
    semester: number;
  };
  lecturerAssignments: LecturerCourseOffering[];
  courseClasses: CourseOfferingClass[];
  createdAt: string;
}
