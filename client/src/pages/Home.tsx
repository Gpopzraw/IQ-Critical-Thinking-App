import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LanguageSwitcher } from '../components/LanguageSwitcher';
import { AiDemo } from '../components/AiDemo';

export function Home() {
  const { t } = useTranslation();

  return (
    <div className="container">
      <header className="header">
        <h1>{t('app.title')}</h1>
        <p className="subtitle">{t('app.tagline')}</p>
        <LanguageSwitcher />
      </header>

      <main className="main">
        <motion.div
          className="hero"
          initial={{ scale: 0.98, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <div className="hero-content">
            <h1>{t('app.title')}</h1>
            <p>{t('app.tagline')}</p>
            <div className="btn-row" style={{ marginTop: 14 }}>
              <Link to="/level/beginner" className="btn primary" aria-label="Start Beginner level">
                {t('levels.beginner')} • {t('actions.start') || 'Start'}
              </Link>
              <a href="#ai-demo" className="btn ghost" aria-label="Try AI demo">
                {t('actions.try_ai') || 'Try AI Demo'}
              </a>
            </div>
          </div>
          <motion.div
            className="hero-anim"
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ repeat: Infinity, duration: 6 }}
          />
        </motion.div>

        <motion.section
          className="cards"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Link to="/level/beginner" className="card-link" aria-label="Go to Beginner level">
            <div className="card" role="button" tabIndex={0}>
              <h3>{t('levels.beginner')}</h3>
              <p>{t('levels.beginner_desc')}</p>
            </div>
          </Link>

          <Link to="/level/intermediate" className="card-link" aria-label="Go to Intermediate level">
            <div className="card" role="button" tabIndex={0}>
              <h3>{t('levels.intermediate')}</h3>
              <p>{t('levels.intermediate_desc')}</p>
            </div>
          </Link>

          <Link to="/level/advanced" className="card-link" aria-label="Go to Advanced level">
            <div className="card" role="button" tabIndex={0}>
              <h3>{t('levels.advanced')}</h3>
              <p>{t('levels.advanced_desc')}</p>
            </div>
          </Link>
        </motion.section>

        <div id="ai-demo" style={{ scrollMarginTop: 80 }}>
          <AiDemo />
        </div>
      </main>

      <footer className="footer">{t('app.footer')}</footer>
    </div>
  );
}
