export enum ExamType {
  WAEC = 'WAEC',
  NECO = 'NECO',
  JAMB = 'JAMB'
}

export interface Question {
  id: string;
  examType: ExamType;
  subjectId: string;
  questionText: string;
  questionType: 'MULTIPLE_CHOICE' | 'THEORY' | 'PRACTICAL';
  options?: string[];
  correctAnswer: string;
  explanation?: string;
  difficulty: 'BASIC' | 'INTERMEDIATE' | 'ADVANCED';
  tags: string[];
}

export interface ExamResult {
  score: number;
  correctAnswers: number;
  totalQuestions: number;
  timeSpent: number;
  weakAreas: string[];
}

export interface User {
  id: string;
  email: string;
  name: string;
}

import { Request } from 'express';

export interface JwtPayload {
  id: string;
  email: string;
}

export interface RequestWithUser extends Request {
  user?: JwtPayload;
}
