import { StudentProdi } from "./student";
import { CourseOffering } from "./course";

export type PcesStatus = 'PASSED' | 'FAILED';

export interface PcesIndicator {
  id: string;
  categoryId: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}

export interface PcesCategory {
  id: string;
  templateId: string;
  name: string;
  description?: string;
  indicators: PcesIndicator[];
  createdAt: string;
  updatedAt: string;
}

export interface PcesTemplate {
  id: string;
  name: string;
  description?: string;
  courseOfferingId: string;
  courseOffering?: CourseOffering;
  minScore: number;
  categories: PcesCategory[];
  _count?: {
    categories: number;
    assessments: number;
  };
  createdAt: string;
  updatedAt: string;
  deletedAt?: string | null;
}

export interface PcesAssessment {
  id: string;
  studentId: string;
  courseOfferingId: string;
  lecturerId: string;
  templateId: string;
  finalScore: number;
  status: PcesStatus;
  createdAt: string;
  updatedAt: string;
}

export interface PraKlinikGraduation {
  studentId: string;
  studentName: string;
  studentNim: string;
  prodi: StudentProdi;
  avgQuizScore: number;
  avgPcesScore: number;
  finalPraKlinikScore: number;
  praklinikWeight: number;
  threshold: number;
  isPassed: boolean;
  status: PcesStatus;
}

export interface GetPcesTemplatesParams {
  courseOfferingId?: string;
  page?: number;
  limit?: number;
  deleted?: boolean;
}
