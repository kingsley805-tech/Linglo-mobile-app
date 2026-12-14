import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import es from './es.json';

/** UI copy is keyed by its English text, so English needs no file and a missing translation falls back to it. */
export const uiLanguages = [{ id: 'en', name: 'English' }, { id: 'es', name: 'Español' }];

void i18n.use(initReactI18next).init({
  resources: { es: { translation: es } },
  lng: 'en',
  fallbackLng: 'en',
  keySeparator: false,
  nsSeparator: false,
  interpolation: { escapeValue: false },
});
export default i18n;
