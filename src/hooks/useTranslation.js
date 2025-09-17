// hooks/useTranslation.js
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations';

export const useTranslation = () => {
  const { language } = useLanguage();
  const t = (key) => {
    return key.split('.').reduce((obj, k) => obj?.[k], translations[language]) || key;
  };
  return { t };
};
