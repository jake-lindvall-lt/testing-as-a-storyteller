import { useContext } from "react";
import { ThemeContext } from "./ThemeContextDef";

export function useTheme() {
  return useContext(ThemeContext)!;
}
