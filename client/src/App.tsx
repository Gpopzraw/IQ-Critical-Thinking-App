import React from 'react';
import { useTranslation } from 'react-i18next';
import { LanguageSwitcher } from './components/LanguageSwitcher';
import { motion } from 'framer-motion';
import { AiDemo } from './components/AiDemo';

export default function App() {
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
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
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
          <div className="card">
            <h3>{t('levels.beginner')}</h3>
            <p>{t('levels.beginner_desc')}</p>
          </div>
          <div className="card">
            <h3>{t('levels.intermediate')}</h3>
            <p>{t('levels.intermediate_desc')}</p>
          </div>
          <div className="card">
            <h3>{t('levels.advanced')}</h3>
            <p>{t('levels.advanced_desc')}</p>
          </div>
        </motion.section>

        <AiDemo />
      </main>

      <footer className="footer">{t('app.footer')}</footer>
    </div>
  );
}
