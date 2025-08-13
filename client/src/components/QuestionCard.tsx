import { useState } from 'react';
import { Question } from '../types';
import '../styles/QuestionCard.css';

interface QuestionCardProps {
  question: Question;
  selectedAnswer?: string;
  onAnswerSelect: (questionId: string, answer: string) => void;
}

export const QuestionCard = ({
  question,
  selectedAnswer,
  onAnswerSelect
}: QuestionCardProps) => {
  const [value, setValue] = useState(selectedAnswer || '');

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const answer = event.target.value;
    setValue(answer);
    onAnswerSelect(question.id, answer);
  };

  return (
    <div className="question-card">
      <div className="question-header">
        <h3>{question.questionText}</h3>
      </div>
      
      {question.questionType === 'MULTIPLE_CHOICE' && (
        <div className="options-container">
          {question.options?.map((option, index) => (
            <div 
              key={index} 
              className={`option ${value === option ? 'selected' : ''}`}
            >
              <label>
                <input
                  type="radio"
                  name={`question-${question.id}`}
                  value={option}
                  checked={value === option}
                  onChange={handleChange}
                />
                {option}
              </label>
            </div>
          ))}
        </div>
      )}

      {question.questionType === 'THEORY' && (
        <div className="theory-notice">
          Essay question - answer will be evaluated by tutor
        </div>
      )}

      {question.questionType === 'PRACTICAL' && (
        <div className="practical-notice">
          Practical exercise - follow instructions in exam center
        </div>
      )}

      <div className="question-meta">
        <span>Difficulty: {question.difficulty}</span>
        <span>Subject: {question.subjectId}</span>
      </div>
    </div>
  );
};
