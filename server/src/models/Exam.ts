import { z } from 'zod';
import db from '../lib/db';

export enum ExamType {
  WAEC = 'WAEC',
  NECO = 'NECO', 
  JAMB = 'JAMB'
}

export enum QuestionType {
  MULTIPLE_CHOICE = 'MULTIPLE_CHOICE',
  THEORY = 'THEORY',
  PRACTICAL = 'PRACTICAL'
}

export enum DifficultyLevel {
  BASIC = 'BASIC',
  INTERMEDIATE = 'INTERMEDIATE',
  ADVANCED = 'ADVANCED'
}

export const QuestionSchema = z.object({
  id: z.string().uuid(),
  examType: z.nativeEnum(ExamType),
  subjectId: z.string().uuid(),
  questionText: z.string().min(10),
  questionType: z.nativeEnum(QuestionType),
  options: z.array(z.string()).optional(),
  correctAnswer: z.string(),
  explanation: z.string().optional(),
  difficulty: z.nativeEnum(DifficultyLevel),
  tags: z.array(z.string()),
  createdAt: z.date(),
  updatedAt: z.date()
});

export const SubjectSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  description: z.string().optional(),
  examTypes: z.array(z.nativeEnum(ExamType)),
  createdAt: z.date(),
  updatedAt: z.date()  
});

export const UserAttemptSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  questionId: z.string().uuid(),
  selectedAnswer: z.string(),
  isCorrect: z.boolean(),
  timeSpent: z.number(), // seconds
  createdAt: z.date()
});

export const PerformanceMetricsSchema = z.object({
  userId: z.string().uuid(),
  subjectId: z.string().uuid(),
  examType: z.nativeEnum(ExamType),
  totalAttempts: z.number(),
  correctAttempts: z.number(),
  averageTime: z.number(),
  weakAreas: z.array(z.string()),
  lastAttempted: z.date().optional()
});

// Database models
export const createExamTables = async () => {
  await db.query(`
    CREATE TABLE IF NOT EXISTS subjects (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      name TEXT NOT NULL,
      description TEXT,
      exam_types TEXT[] NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await db.query(`
    CREATE TABLE IF NOT EXISTS questions (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      exam_type TEXT NOT NULL,
      subject_id UUID REFERENCES subjects(id),
      question_text TEXT NOT NULL,
      question_type TEXT NOT NULL,
      options TEXT[],
      correct_answer TEXT NOT NULL,
      explanation TEXT,
      difficulty TEXT NOT NULL,
      tags TEXT[],
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await db.query(`
    CREATE TABLE IF NOT EXISTS user_attempts (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id UUID NOT NULL,
      question_id UUID REFERENCES questions(id),
      selected_answer TEXT NOT NULL,
      is_correct BOOLEAN NOT NULL,
      time_spent INTEGER NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await db.query(`
    CREATE TABLE IF NOT EXISTS performance_metrics (
      user_id UUID NOT NULL,
      subject_id UUID REFERENCES subjects(id),
      exam_type TEXT NOT NULL,
      total_attempts INTEGER NOT NULL DEFAULT 0,
      correct_attempts INTEGER NOT NULL DEFAULT 0,
      average_time FLOAT NOT NULL DEFAULT 0,
      weak_areas TEXT[],
      last_attempted TIMESTAMPTZ,
      PRIMARY KEY (user_id, subject_id, exam_type)
    );
  `);
};

// CRUD Operations
export const createQuestion = async (data: z.infer<typeof QuestionSchema>) => {
  // Implementation omitted for brevity
};

export const getQuestionsBySubject = async (subjectId: string, examType: ExamType) => {
  // Implementation omitted for brevity  
};
