import { Router, Response } from 'express';
import { db } from '../lib/db';
import { ExamType, Question, RequestWithUser } from '../types';
import { authenticateJWT } from '../middlewares/auth';

const router = Router();

// Get questions for an exam type
router.get('/:examType/questions', authenticateJWT, async (req: RequestWithUser, res: Response) => {
  try {
    const { examType } = req.params;
    const questions = await db.query<Question>(
      'SELECT * FROM questions WHERE exam_type = $1 ORDER BY RANDOM() LIMIT 20',
      [examType]
    );
    res.json(questions.rows);
  } catch (error) {
    console.error('Error fetching exam questions:', error);
    res.status(500).json({ error: 'Failed to fetch questions' });
  }
});

// Submit exam results
router.post('/:examType/results', authenticateJWT, async (req: RequestWithUser, res: Response) => {
  try {
    const { examType } = req.params;
    const { answers } = req.body;
    const userId = req.user?.id; // Assuming authenticated user

    // Calculate score
    const questions = await db.query<{id: string, correct_answer: string}>(
      'SELECT id, correct_answer FROM questions WHERE id = ANY($1)',
      [Object.keys(answers)]
    );
    
    const correct = questions.rows.filter(
      (q: {id: string, correct_answer: string}) => answers[q.id] === q.correct_answer
    ).length;
    const score = Math.round((correct / questions.rows.length) * 100);

    // Identify weak areas
    const weakAreas = await db.query<{subject_id: string}>(
      `SELECT DISTINCT subject_id 
       FROM questions 
       WHERE id = ANY($1) AND id NOT IN (
         SELECT id FROM questions WHERE id = ANY($1) AND correct_answer = ANY($2)
       )`,
      [Object.keys(answers), Object.values(answers)]
    );

    // Save attempt
    await db.query(
      `INSERT INTO performance_metrics 
       (user_id, subject_id, exam_type, total_attempts, correct_attempts, average_time, weak_areas)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       ON CONFLICT (user_id, subject_id, exam_type) 
       DO UPDATE SET
         total_attempts = performance_metrics.total_attempts + 1,
         correct_attempts = performance_metrics.correct_attempts + $5,
         weak_areas = $7`,
      [userId, null, examType, 1, correct, 0, weakAreas.rows.map(r => r.subject_id)]
    );

    res.json({ 
      score, 
      weakAreas: weakAreas.rows.map((r: {subject_id: string}) => r.subject_id) 
    });
  } catch (error) {
    console.error('Error submitting exam results:', error);
    res.status(500).json({ error: 'Failed to submit results' });
  }
});

export default router;
