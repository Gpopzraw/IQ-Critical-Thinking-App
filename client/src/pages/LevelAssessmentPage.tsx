import React from 'react';
import { Link, useParams } from 'react-router-dom';

export default function LevelAssessmentPage() {
  const { levelId } = useParams<{ levelId: string }>();
  return (
    <div className="container">
      <header className="header">
        <h1>Assessment</h1>
        <p className="subtitle">Level: {levelId}</p>
      </header>
      <main className="main">
        <div className="card">
          <p>This is a placeholder for the assessment flow. We will implement adaptive items here.</p>
        </div>
        <Link to={`/level/${levelId}`} className="btn" aria-label="Back to level">Back to Level</Link>
      </main>
    </div>
  );
}
