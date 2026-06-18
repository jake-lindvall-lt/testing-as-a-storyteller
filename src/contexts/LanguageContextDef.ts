import { createContext } from "react";

export type Language = "english" | "spanish";

type Translations = {
  [key: string]: (param?: string) => string;
};

export const LANGUAGE_STORAGE_KEY = "lang";
export const SUPPORTED_LANGUAGES: Language[] = ["english", "spanish"];
export const LANGUAGES: Record<Language, Translations> = {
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

type LanguageContextType = {
  language: Language;
  translations: Translations;
};

export const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined,
);
