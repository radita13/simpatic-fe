export interface EligibleClass {
  id: string;
  name: string;
  year: number;
  prodi: string;
}

export interface PlottingAssignPayload {
  studentId: string;
  classId: string;
}

export interface EligibleClassesResponse {
  currentClass: string | null;
  eligibleClasses: EligibleClass[];
}

export interface PlottingResponse {
  success: boolean;
  message: string;
  data?: unknown;
}
