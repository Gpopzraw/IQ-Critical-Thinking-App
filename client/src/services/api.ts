import { ExamType, Question } from '../types';
import { getToken } from './auth';

const API_BASE = import.meta.env.VITE_API_BASE || '/api';

export const getAuthHeaders = (): HeadersInit => {
  const token = getToken();
  const headers: HeadersInit = {
    'Content-Type': 'application/json'
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
};

export const getExamQuestions = async (examType: ExamType): Promise<Question[]> => {
  try {
    const response = await fetch(`${API_BASE}/exams/${examType}/questions`, {
      headers: getAuthHeaders()
    });
    if (!response.ok) {
      throw new Error('Failed to fetch questions');
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching exam questions:', error);
    throw error;
  }
};

export const submitExamResults = async (
  examType: ExamType,
  answers: Record<string, string>
): Promise<{ score: number; weakAreas: string[] }> => {
  try {
    const response = await fetch(`${API_BASE}/exams/${examType}/results`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ answers }),
    });
    if (!response.ok) {
      throw new Error('Failed to submit results');
    }
    return await response.json();
  } catch (error) {
    console.error('Error submitting exam results:', error);
    throw error;
  }
};

export const aiComplete = async (prompt: string): Promise<string> => {
  try {
    const response = await fetch(`${API_BASE}/ai/complete`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ prompt }),
    });
    if (!response.ok) {
      throw new Error('AI request failed');
    }
    const data = await response.json();
    return data.result;
  } catch (error) {
    console.error('Error calling AI completion:', error);
    throw error;
  }
};
