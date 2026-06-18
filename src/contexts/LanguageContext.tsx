import { useMemo, useState, type ReactNode } from "react";
import {
  LanguageContext,
  type Language,
  type Translations,
} from "./LanguageContextDef";

const LANGUAGE_STORAGE_KEY = "lang";

const languages: Record<Language, Translations> = {
  english: {
    login: () => "Log in",
    chooseWisely: () => "Choose wisely.",
    loginAs: (namePlusSwag) => `Log In as ${namePlusSwag}`,
    welcome: (name) => `Welcome, ${name}. We love you and you are cool`,
    dashboardLede: (name) => `A simple dashboard view for the ${name} role.`,
    back: () => "Back",
    message: () => "Message",
    messagePlaceholder: (name) => `Type something as ${name}`,
    submit: () => "Submit",
  },
  spanish: {
    login: () => "Iniciar sesión",
    chooseWisely: () => "Elige con sabiduría.",
    loginAs: (namePlusSwag) => `Entrar como ${namePlusSwag}`,
    welcome: (name) => `Bienvenido, ${name}. Te queremos y eres genial`,
    dashboardLede: (name) => `Una vista del panel para el rol ${name}.`,
    back: () => "Volver",
    message: () => "Mensaje",
    messagePlaceholder: (name) => `Escribe algo como ${name}`,
    submit: () => "Enviar",
  },
};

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
      translations: languages[language],
    }),
    [language],
  );

  return <LanguageContext value={value}>{children}</LanguageContext>;
}
