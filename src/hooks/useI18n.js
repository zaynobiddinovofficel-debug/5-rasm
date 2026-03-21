import uz from '../i18n/locales/uz.json';
import ru from '../i18n/locales/ru.json';
import en from '../i18n/locales/en.json';
import { useLanguageStore } from '../store/languageStore';

const dict = { uz, ru, en };

export const useI18n = () => {
  const lang = useLanguageStore((s) => s.lang);
  const t = (key) => dict[lang][key] || dict['uz'][key] || key;
  return { t, lang };
};
