import { useMemo, useState, type ReactNode } from "react";
import {
  LANGUAGE_STORAGE_KEY,
  LanguageContext,
  LANGUAGES,
  type Language,
} from "./LanguageContextDef";

function isLanguage(value: string | null): value is Language {
  return value === "english" || value === "spanish";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language] = useState<Language>(() => {
    const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY);

    if (isLanguage(stored)) return stored;

    localStorage.setItem(LANGUAGE_STORAGE_KEY, "english");
    return "english";
  });

  const value = useMemo(
    () => ({
      language,
      translations: LANGUAGES[language],
    }),
    [language],
  );

  return <LanguageContext value={value}>{children}</LanguageContext>;
}
