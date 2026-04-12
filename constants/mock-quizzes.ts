import { Quiz, QuizAttempt } from '@/types/quiz';

export const MOCK_ACTIVE_QUIZ: Quiz = {
  id: '1',
  title: 'Ujian Anatomi Dasar',
  description: 'Ujian harian mengenai sistem rangka dan otot manusia.',
  type: 'MULTIPLE_CHOICE',
  courseId: 'c1',
  lecturerId: 'l1',
  isPublished: true,
  createdAt: '2026-04-01T00:00:00Z',
  updatedAt: '2026-04-01T00:00:00Z',
  questions: [
    {
      id: 'q1',
      quizId: '1',
      type: 'MULTIPLE_CHOICE',
      questionText: 'Berapakah jumlah tulang pada tubuh manusia dewasa?',
      options: ['A. 200', 'B. 204', 'C. 206', 'D. 210'],
      correctOption: 'C'
    },
    {
      id: 'q2',
      quizId: '1',
      type: 'MULTIPLE_CHOICE',
      questionText: 'Tulang terpanjang pada tubuh manusia adalah...',
      options: ['A. Femur', 'B. Tibia', 'C. Humerus', 'D. Fibula'],
      correctOption: 'A'
    },
    {
      id: 'q3',
      quizId: '1',
      type: 'ESSAY',
      questionText: 'Jelaskan perbedaan antara otot lurik dan otot polos serta lokasinya pada tubuh manusia.',
    }
  ]
};

export const MOCK_ATTEMPT: QuizAttempt = {
  id: 'a1',
  quizId: '1',
  studentId: 's1',
  mcqScore: 100,
  finalScore: 100,
  isGraded: true,
  createdAt: '2026-04-12T10:00:00Z',
  updatedAt: '2026-04-12T10:05:00Z',
  quiz: MOCK_ACTIVE_QUIZ
};
