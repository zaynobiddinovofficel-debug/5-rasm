import { useLanguageStore } from '../store/languageStore';

const saved = localStorage.getItem('rayhon-lang');
if (!saved) localStorage.setItem('rayhon-lang', 'uz');
useLanguageStore.setState({ lang: saved || 'uz' });
