import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import uz from "./locales/uz/common.json";
import ru from "./locales/ru/common.json";
import en from "./locales/en/common.json";

const saved = localStorage.getItem("lang") || "uz";

i18n
  .use(initReactI18next)
  .init({
    resources: {
      uz: { translation: uz },
      ru: { translation: ru },
      en: { translation: en }
    },
    lng: saved,
    fallbackLng: "uz",
    interpolation: { escapeValue: false }
  });

i18n.on("languageChanged", (lng) => {
  localStorage.setItem("lang", lng);
});

export default i18n;
