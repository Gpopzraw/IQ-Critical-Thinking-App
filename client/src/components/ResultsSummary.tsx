import { Question } from '../types';
import '../styles/ResultsSummary.css';

interface ResultsSummaryProps {
  score: number;
  questions: Question[];
  answers: Record<string, string>;
}

export const ResultsSummary = ({
  score,
  questions,
  answers
}: ResultsSummaryProps) => {
  const correctCount = questions.filter(
    q => answers[q.id] === q.correctAnswer
  ).length;

  const weakAreas = Array.from(
    new Set(
      questions
        .filter(q => answers[q.id] !== q.correctAnswer)
        .map(q => q.subjectId)
    )
  );

  return (
    <div className="results-summary">
      <div className="score-section">
        <h2>Exam Results</h2>
        <div className="score-circle">
          <span>{score}%</span>
        </div>
        <p>
          You answered {correctCount} out of {questions.length} questions correctly
        </p>
      </div>

      <div className="weak-areas">
        <h3>Areas to Improve</h3>
        {weakAreas.length > 0 ? (
          <ul>
            {weakAreas.map(subjectId => (
              <li key={subjectId}>{subjectId}</li>
            ))}
          </ul>
        ) : (
          <p>Great job! No weak areas identified.</p>
        )}
      </div>

      <div className="action-buttons">
        <button className="review-btn">Review Questions</button>
        <button className="retake-btn">Retake Exam</button>
      </div>
    </div>
  );
};
