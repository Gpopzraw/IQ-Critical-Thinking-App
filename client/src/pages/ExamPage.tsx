import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { ExamType } from '@types';
import { getExamQuestions } from '@services/api';
import {
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Grid,
  LinearProgress,
  Typography,
  useTheme
} from '@mui/material';
import { QuestionCard } from '@components/QuestionCard';
import { ResultsSummary } from '@components/ResultsSummary';

export const ExamPage = () => {
  const { examType } = useParams<{ examType: ExamType }>();
  const theme = useTheme();
  const [questions, setQuestions] = useState<any[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const loadQuestions = async () => {
      try {
        const data = await getExamQuestions(examType!);
        setQuestions(data);
      } catch (error) {
        console.error('Failed to load questions:', error);
      } finally {
        setIsLoading(false);
      }
    };
    loadQuestions();
  }, [examType]);

  const handleAnswerSelect = (questionId: string, answer: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  const handleSubmit = () => {
    const correct = questions.filter(
      q => answers[q.id] === q.correctAnswer
    ).length;
    setScore(Math.round((correct / questions.length) * 100));
    setIsSubmitted(true);
  };

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" mt={4}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ maxWidth: 1200, mx: 'auto', p: 3 }}>
      <Card sx={{ mb: 3, bgcolor: theme.palette.primary.light }}>
        <CardContent>
          <Typography variant="h4" component="h1" gutterBottom>
            {examType} Exam Preparation
          </Typography>
          <LinearProgress
            variant="determinate"
            value={((currentIndex + 1) / questions.length) * 100}
            sx={{ height: 10, borderRadius: 5 }}
          />
          <Typography variant="subtitle1" mt={1}>
            Question {currentIndex + 1} of {questions.length}
          </Typography>
        </CardContent>
      </Card>

      {!isSubmitted ? (
        <QuestionCard
          question={questions[currentIndex]}
          selectedAnswer={answers[questions[currentIndex]?.id]}
          onAnswerSelect={handleAnswerSelect}
        />
      ) : (
        <ResultsSummary 
          score={score}
          questions={questions}
          answers={answers}
        />
      )}

      <Grid container justifyContent="space-between" mt={4}>
        <Button
          variant="contained"
          disabled={currentIndex === 0}
          onClick={() => setCurrentIndex(prev => prev - 1)}
        >
          Previous
        </Button>
        
        {currentIndex < questions.length - 1 ? (
          <Button
            variant="contained"
            onClick={() => setCurrentIndex(prev => prev + 1)}
          >
            Next
          </Button>
        ) : (
          <Button
            variant="contained"
            color="secondary"
            onClick={handleSubmit}
            disabled={Object.keys(answers).length !== questions.length}
          >
            Submit Exam
          </Button>
        )}
      </Grid>
    </Box>
  );
};
