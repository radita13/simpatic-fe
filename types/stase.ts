import { Hospital } from './hospital';
import { CourseOffering } from './course';
import { Student } from './student';

export interface Stase {
  id: string;
  name: string;
  courseOfferingId: string;
  startDate: string;
  endDate: string;
  courseOffering?: CourseOffering;
  createdAt: string;
  updatedAt: string;
  deletedAt?: string | null;
  staseGroups?: StaseGroup[];
}

export interface StaseGroup {
  id: string;
  staseId: string;
  hospitalId: string;
  name: string;
  stase?: Stase;
  hospital?: Hospital;
  members?: StaseGroupMember[];
  createdAt: string;
  updatedAt: string;
}

export interface StaseGroupMember {
  studentId: string;
  staseGroupId: string;
  sikap?: string | null;
  student?: Student;
  staseGroup?: StaseGroup;
}

export interface StaseAssessmentTemplate {
  id: string;
  name: string;
  weight: number;
  courseOfferingId: string;
  courseOffering?: CourseOffering;
  aspects?: StaseAspect[];
  createdAt: string;
  updatedAt: string;
  deletedAt?: string | null;
}

export interface StaseAspect {
  id: string;
  templateId: string;
  name: string;
  subIndicators?: StaseSubIndicator[];
  createdAt: string;
  updatedAt: string;
}

export interface StaseSubIndicator {
  id: string;
  aspectId: string;
  name: string;
  weight: number;
  createdAt: string;
  updatedAt: string;
}

export interface GetStasesParams {
  page?: number;
  limit?: number;
  search?: string;
  courseOfferingId?: string;
  deleted?: boolean;
}

export interface CreateStaseData {
  name: string;
  courseOfferingId: string;
  startDate: string;
  endDate: string;
}

export interface UpdateStaseData {
  name?: string;
  startDate?: string;
  endDate?: string;
}

export interface CreateStaseGroupData {
  name: string;
  hospitalId: string;
}

export interface UpdateStaseGroupData {
  name?: string;
  hospitalId?: string;
}

export interface CreateStaseTemplateData {
  name: string;
  weight: number;
  courseOfferingId: string;
}

export interface UpdateStaseTemplateData {
  name?: string;
  weight?: number;
}
