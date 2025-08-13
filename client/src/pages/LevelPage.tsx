import React from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { PayButton } from '../components/PayButton';

export function LevelPage() {
  const { levelId } = useParams<{ levelId: string }>();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const onStartAssessment = () => {
    // TODO: Wire to real assessment flow
    navigate(`/level/${levelId}/assessment`);
  };

  const onPractice = () => {
    // TODO: Wire to practice flow (WebXR/Unity later)
    alert('Practice mode coming soon with AR/VR experiences.');
  };

  return (
    <div className="container">
      <header className="header">
        <h1>{t('app.title')}</h1>
        <Link to="/" className="card-link" aria-label="Back to Home">
          ← {t('levels.' + (levelId || 'beginner'))}
        </Link>
      </header>

      <main className="main">
        <div className="card" style={{ marginBottom: 16 }}>
          <h2 style={{ marginTop: 0, marginBottom: 8, textTransform: 'capitalize' }}>{levelId}</h2>
          <p style={{ color: 'var(--muted)', marginTop: 0 }}>{t(`levels.${levelId}_desc`)}</p>
        </div>

        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <button onClick={onStartAssessment} className="btn primary">Start Assessment</button>
          <button onClick={onPractice} className="btn">Practice (AR/VR)</button>
          <Link to="/" className="btn" aria-label="Back to Home">Back</Link>
        </div>

        <div className="card" style={{ marginTop: 16 }}>
          <h3 style={{ marginTop: 0 }}>Unlock Full Access</h3>
          <p style={{ color: 'var(--muted)', marginTop: 0 }}>Support development and unlock premium content.</p>
          <PayButton email="test@example.com" amountNgn={2000} label="Pay ₦2,000 with Paystack" />
        </div>
      </main>
    </div>
  );
}
