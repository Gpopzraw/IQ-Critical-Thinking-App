import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import en from '../locales/en.json';
import fr from '../locales/fr.json';
import es from '../locales/es.json';
import ar from '../locales/ar.json';
import ha from '../locales/ha.json';
import ig from '../locales/ig.json';
import yo from '../locales/yo.json';
import pcm from '../locales/pcm.json';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      fr: { translation: fr },
      es: { translation: es },
      ar: { translation: ar },
      ha: { translation: ha },
      ig: { translation: ig },
      yo: { translation: yo },
      pcm: { translation: pcm },
    },
    fallbackLng: 'en',
    supportedLngs: ['en', 'fr', 'es', 'ar', 'ha', 'ig', 'yo', 'pcm'],
    interpolation: { escapeValue: false },
    detection: { order: ['querystring', 'localStorage', 'navigator'] },
  });

export default i18n;
