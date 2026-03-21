import React from 'react';
import { useLanguageStore } from '../../store/languageStore';

const langs = [
  { id: 'uz', label: 'Uz' },
  { id: 'ru', label: 'Ru' },
  { id: 'en', label: 'En' },
];

const LanguageSwitcher = () => {
  const { lang, setLang } = useLanguageStore();
  return (
    <div className="flex items-center gap-1 bg-mist rounded-xl px-2 py-1 border border-softgray/60">
      {langs.map((l) => (
        <button
          key={l.id}
          onClick={() => setLang(l.id)}
          className={`px-2 py-1 rounded-lg text-sm font-semibold ${lang === l.id ? 'bg-gold text-midnight shadow-glow' : 'text-gray-600'}`}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
};

export default LanguageSwitcher;
