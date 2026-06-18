import { useState } from "react";
import "./App.css";
import { LanguageProvider } from "./contexts/LanguageContext";
import { ThemeProvider } from "./contexts/ThemeContext";
import { useTheme } from "./contexts/useTheme";
import Dashboard from "./screens/Dashboard";
import Login from "./screens/Login";
import type { Role } from "./types/role";

function AppContent() {
  const [role, setRole] = useState<Role | null>(null);
  const { theme } = useTheme();

  return (
    <main className="app" data-theme={theme}>
      {role ? (
        <Dashboard role={role} onBack={() => setRole(null)} />
      ) : (
        <Login onLogin={setRole} />
      )}
    </main>
  );
}

function App() {
  return (
    <LanguageProvider>
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </LanguageProvider>
  );
}

export default App;
