import { useContext } from "react";
import { LanguageContext } from "./LanguageContextDef";

export function useLanguage() {
  return useContext(LanguageContext)!;
}
