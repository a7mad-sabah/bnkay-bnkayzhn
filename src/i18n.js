import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import ku from "./locales/ku.json";
import fa from "./locales/fa.json";
import en from "./locales/en.json";
import ar from "./locales/ar.json";

i18n.use(initReactI18next).init({
  resources: {
    ku: { translation: ku },
    fa: { translation: fa },
    en: { translation: en },
    ar: { translation: ar },
  },
  lng: "ku", // زمانێکی پێشوەختە
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});

export default i18n;
