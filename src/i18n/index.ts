import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './locales/en.json';
import es from './locales/es.json';
import { LANGUAGES } from './languages';
import { getLocalStorage } from '../storage/localStorage';

const savedLanguage = getLocalStorage('i18n') || 'es';

i18n.use(initReactI18next).init({
  resources: {
    es: { translation: es },
    en: { translation: en },
  },
  supportedLngs: LANGUAGES,
  lng: savedLanguage,
  fallbackLng: savedLanguage,
  interpolation: { escapeValue: false },
});

export default i18n;
