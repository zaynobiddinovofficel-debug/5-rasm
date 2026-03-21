import { create } from 'zustand';

export const useLanguageStore = create((set) => ({
  lang: 'uz',
  setLang: (lang) => {
    localStorage.setItem('rayhon-lang', lang);
    set({ lang });
  },
}));
