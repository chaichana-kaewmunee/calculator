import { useEffect, useState } from "react";
import type { Language } from "../../i18n/translations";
import { readStorage, writeStorage } from "../../persistence/storage";

export type Theme = "light" | "dark";

const THEME_KEY = "calculator.theme.v1";
const LANGUAGE_KEY = "calculator.language.v1";

function loadTheme(): Theme {
  return readStorage(THEME_KEY) === "dark" ? "dark" : "light";
}

function loadLanguage(): Language {
  return readStorage(LANGUAGE_KEY) === "th" ? "th" : "en";
}

export function usePreferences() {
  const [theme, setTheme] = useState<Theme>(loadTheme);
  const [language, setLanguage] = useState<Language>(loadLanguage);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    writeStorage(THEME_KEY, theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
    writeStorage(LANGUAGE_KEY, language);
  }, [language]);

  return { theme, setTheme, language, setLanguage };
}
