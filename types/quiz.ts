export type QuizType = 'MULTIPLE_CHOICE' | 'ESSAY' | 'MIXED';
export type QuestionType = 'MULTIPLE_CHOICE' | 'ESSAY';

export interface Quiz {
  id: string;
  title: string;
  description?: string;
  type: QuizType;
  courseId: string;
  courseName?: string;
  lecturerId: string;
  lecturerName?: string;
  deadline?: string;
  isPublished: boolean;
  questions?: QuizQuestion[];
  createdAt: string;
  updatedAt: string;
}

export interface QuizQuestion {
  id: string;
  quizId: string;
  type: QuestionType;
  questionText: string;
  weight?: number;
  options?: string[]; // For MCQ: ["A. Option 1", "B. Option 2", ...]
  correctOption?: string; // For MCQ: "A"
}

export interface QuizAttempt {
  id: string;
  quizId: string;
  studentId: string;
  mcqScore: number;
  essayScore?: number | null;
  finalScore?: number | null;
  isGraded: boolean;
  createdAt: string;
  updatedAt: string;
  quiz?: Quiz;
  answers?: QuizAnswer[];
}

export interface QuizAnswer {
  id: string;
  attemptId: string;
  questionId: string;
  answerText?: string | null;
  selectedOption?: string | null;
  score?: number | null;
  question?: QuizQuestion;
}

export interface QuizListItem extends Quiz {
  status: 'AVAILABLE' | 'ATTEMPTED' | 'COMPLETED';
  myAttempt?: QuizAttempt;
}
