'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { 
  ChevronLeft, 
  ChevronRight, 
  Send, 
  Clock, 
  AlertTriangle 
} from 'lucide-react';
import { Quiz } from '@/types/quiz';
import { cn } from '@/lib/utils/utils';
import { useQuizSession } from '@/hooks/students/useQuizSession';
import { Skeleton } from '@/components/ui/skeleton';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface QuizTakeSessionProps {
  quiz: Quiz;
}

export default function QuizTakeSession({ quiz }: QuizTakeSessionProps) {
  const { loading, isSubmitting, submitQuiz } = useQuizSession(quiz.id);
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<
    Record<string, { selectedOption?: string; answerText?: string }>
  >({});
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  const questions = quiz.questions || [];
  const currentQuestion = questions[currentIndex];
  const totalQuestions = questions.length;
  const progress = ((currentIndex + 1) / totalQuestions) * 100;

  const answeredCount = Object.keys(answers).filter(
    (id) => answers[id]?.selectedOption || answers[id]?.answerText,
  ).length;
  const isAllAnswered = answeredCount === totalQuestions;

  const handleNext = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const updateAnswer = (
    questionId: string,
    value: { selectedOption?: string; answerText?: string },
  ) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: { ...prev[questionId], ...value },
    }));
  };

  const handleSubmitRequest = () => {
    setIsConfirmOpen(true);
  };

  const handleFinalSubmit = async () => {
    setIsConfirmOpen(false);
    await submitQuiz(answers);
  };

  if (loading) {
    return (
      <div className='space-y-6'>
         <Skeleton className='h-2 w-full' />
         <div className='flex flex-col lg:flex-row gap-6'>
           <Skeleton className='h-[400px] flex-1 rounded-2xl' />
           <Skeleton className='h-[400px] w-80 rounded-2xl' />
         </div>
      </div>
    );
  }

  return (
    <div className='flex flex-col gap-6 lg:flex-row'>
      {/* Left Column: Question Area */}
      <div className='flex-1 space-y-6'>
        <Card className='border-slate-200 p-0 shadow-sm dark:border-slate-800'>
          <CardHeader className='border-b bg-slate-50/50 p-6 dark:bg-slate-900/50'>
            <div className='mb-4 flex items-center justify-between'>
              <span className='text-primary text-sm font-semibold tracking-wider uppercase'>
                Pertanyaan {currentIndex + 1} dari {totalQuestions}
              </span>
              <div className='flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-bold text-amber-600 dark:border-amber-900 dark:bg-amber-900/20'>
                <Clock className='h-3 w-3' />
                <span>Waktu Berjalan: 15:20</span>
              </div>
            </div>
            <Progress value={progress} className='h-2' />
          </CardHeader>

          <CardContent className='p-8'>
            <div className='space-y-8 text-left'>
              <div className='text-xl leading-relaxed font-medium text-slate-800 dark:text-slate-100'>
                {currentQuestion.questionText}
              </div>

              {currentQuestion.type === 'MULTIPLE_CHOICE' ? (
                <RadioGroup
                  value={answers[currentQuestion.id]?.selectedOption || ''}
                  onValueChange={(val) => updateAnswer(currentQuestion.id, { selectedOption: val })}
                  className='space-y-4'
                >
                  {currentQuestion.options?.map((option, idx) => {
                    const optionKey = option.substring(0, 1); // "A", "B", etc.
                    return (
                      <div
                        key={idx}
                        className={cn(
                          'flex items-center space-x-3 rounded-xl border p-4 transition-all hover:bg-slate-50 dark:hover:bg-slate-800/50',
                          answers[currentQuestion.id]?.selectedOption === optionKey
                            ? 'border-primary bg-primary/5 ring-primary ring-1'
                            : 'border-slate-200 dark:border-slate-800',
                        )}
                      >
                        <RadioGroupItem value={optionKey} id={`q-${idx}`} className='sr-only' />
                        <Label
                          htmlFor={`q-${idx}`}
                          className='flex w-full cursor-pointer items-center font-normal'
                        >
                          <span
                            className={cn(
                              'mr-4 flex h-8 w-8 items-center justify-center rounded-lg border text-sm font-bold transition-colors',
                              answers[currentQuestion.id]?.selectedOption === optionKey
                                ? 'bg-primary border-primary text-white'
                                : 'border-slate-200 bg-white text-slate-500 dark:border-slate-700 dark:bg-slate-800',
                            )}
                          >
                            {optionKey}
                          </span>
                          <span className='text-slate-700 dark:text-slate-300'>
                            {option.substring(3)}
                          </span>
                        </Label>
                      </div>
                    );
                  })}
                </RadioGroup>
              ) : (
                <div className='space-y-4'>
                  <Textarea
                    placeholder='Tuliskan jawaban lengkap Anda di sini...'
                    className='focus:ring-primary min-h-[250px] resize-none border-slate-200 p-4 text-base leading-relaxed dark:border-slate-800'
                    value={answers[currentQuestion.id]?.answerText || ''}
                    onChange={(e) =>
                      updateAnswer(currentQuestion.id, { answerText: e.target.value })
                    }
                  />
                </div>
              )}
            </div>
          </CardContent>

          <CardFooter className='flex items-center justify-between border-t p-6'>
            <Button
              variant='outline'
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className='gap-2'
            >
              <ChevronLeft className='h-4 w-4' />
              Sebelumnya
            </Button>

            <div className='flex gap-4'>
              {currentIndex === totalQuestions - 1 ? (
                <Button
                  className='gap-2 bg-green-600 hover:bg-green-700'
                  onClick={handleSubmitRequest}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Mengirim...' : 'Kirim Jawaban'}
                  <Send className='h-4 w-4' />
                </Button>
              ) : (
                <Button onClick={handleNext} className='gap-2'>
                  Selanjutnya
                  <ChevronRight className='h-4 w-4' />
                </Button>
              )}
            </div>
          </CardFooter>
        </Card>
      </div>

      {/* Right Column: Navigation Sidebar */}
      <div className='w-full lg:w-80'>
        <Card className='sticky top-24 border-slate-200 p-0 dark:border-slate-800'>
          <CardHeader className='p-6'>
            <CardTitle className='text-sm font-bold tracking-widest text-slate-500 uppercase'>
              Navigasi Soal
            </CardTitle>
          </CardHeader>
          <CardContent className='p-6 pt-0'>
            <div className='grid grid-cols-5 gap-3'>
              {questions.map((q, idx) => {
                const isAnswered = !!(answers[q.id]?.selectedOption || answers[q.id]?.answerText);
                return (
                  <button
                    key={q.id}
                    onClick={() => setCurrentIndex(idx)}
                    className={cn(
                      'flex h-10 w-10 items-center justify-center rounded-lg text-sm font-bold transition-all',
                      currentIndex === idx
                        ? 'bg-primary ring-primary/20 text-white ring-4'
                        : isAnswered
                          ? 'border border-green-200 bg-green-100 text-green-700 dark:border-green-800 dark:bg-green-900/30 dark:text-green-400'
                          : 'hover:border-primary/50 border border-slate-200 bg-slate-100 text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400',
                    )}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </CardContent>
          <CardFooter className='flex flex-col gap-4 border-t p-6'>
            <div className='flex items-start gap-3 rounded-lg bg-blue-50 p-3 text-xs text-blue-700 dark:bg-blue-900/20 dark:text-blue-400'>
              <AlertTriangle className='mt-0.5 h-4 w-4 shrink-0' />
              <span>Gunakan tombol navigasi atau klik nomor soal untuk berpindah pertanyaan.</span>
            </div>
          </CardFooter>
        </Card>
      </div>

      {/* Confirmation Dialog */}
      <Dialog open={isConfirmOpen} onOpenChange={setIsConfirmOpen}>
        <DialogContent className='sm:max-w-md'>
          <DialogHeader>
            <DialogTitle className='flex items-center gap-2'>
              <AlertTriangle className='h-5 w-5 text-amber-500' />
              Konfirmasi Pengiriman
            </DialogTitle>
            <DialogDescription className='pt-2'>
              {isAllAnswered
                ? 'Apakah Anda yakin ingin mengirimkan seluruh jawaban Anda sekarang? Tindakan ini tidak dapat dibatalkan.'
                : `Anda baru menjawab ${answeredCount} dari ${totalQuestions} soal. Apakah Anda yakin ingin mengirimkan kuis ini sekarang?`}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className='mt-4 flex sm:justify-between'>
            <Button variant='outline' onClick={() => setIsConfirmOpen(false)}>
              Batal
            </Button>
            <Button
              variant='default'
              className='bg-green-600 hover:bg-green-700'
              onClick={handleFinalSubmit}
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Mengirim...' : 'Ya, Kirim Sekarang'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
