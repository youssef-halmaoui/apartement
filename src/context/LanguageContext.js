import { createContext, useContext, useState, useEffect, useCallback } from "react";
import translations from "../translations";

const LanguageContext = createContext();

const languages = [
  { code: "en", label: "English", dir: "ltr" },
  { code: "ar", label: "العربية", dir: "rtl" },
  { code: "fr", label: "Français", dir: "ltr" },
  { code: "es", label: "Español", dir: "ltr" },
];

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    return localStorage.getItem("lang") || "en";
  });

  const direction = languages.find((l) => l.code === lang)?.dir || "ltr";

  useEffect(() => {
    localStorage.setItem("lang", lang);
    document.documentElement.dir = direction;
    document.documentElement.lang = lang;
  }, [lang, direction]);

  const t = useCallback(
    (key) => {
      const keys = key.split(".");
      let result = translations[lang];
      for (const k of keys) {
        if (result && result[k]) result = result[k];
        else return translations.en?.[keys[0]]?.[keys[1]] || key;
      }
      return result;
    },
    [lang]
  );

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, direction, languages }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
