import Button from "../components/Button";
import ThemeToggle from "../components/ThemeToggle";
import { useLanguage } from "../contexts/useLanguage";
import type { Role } from "../types/role";

type LoginProps = {
  onLogin: (role: Role) => void;
};

function Login({ onLogin }: LoginProps) {
  const { translations } = useLanguage();

  return (
    <section className="screen screen--narrow">
      <div className="stack">
        <div className="header-row">
          <ThemeToggle />
        </div>
        <h1>{translations.login()}</h1>
        <p className="lede">{translations.chooseWisely()}</p>
      </div>

      <div className="stack">
        <Button
          text={translations.loginAs("CHAD 💪")}
          variant="red"
          onPress={() => onLogin("CHAD")}
        />
        <Button
          text={translations.loginAs("CHUD 🤓")}
          variant="purple"
          onPress={() => onLogin("CHUD")}
        />
      </div>
    </section>
  );
}

export type { LoginProps };
export default Login;
