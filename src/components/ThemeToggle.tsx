import { useTheme } from "../contexts/useTheme";

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button className="theme-toggle" onClick={toggleTheme}>
      {theme === "light" ? "🌙" : "☀️"}
      <span className="theme-toggle-text">&nbsp; theme</span>
    </button>
  );
}

export default ThemeToggle;
