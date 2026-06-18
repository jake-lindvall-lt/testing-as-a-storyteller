import { createContext } from "react";

export type Language = "english" | "spanish";

export type Translations = {
  [key: string]: (param?: string) => string;
};

type LanguageContextType = {
  language: Language;
  translations: Translations;
};

export const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined,
);
