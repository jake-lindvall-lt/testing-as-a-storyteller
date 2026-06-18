import { useLanguage } from "../contexts/useLanguage";

type WelcomeProps = {
  name: string;
};

function Welcome({ name }: WelcomeProps) {
  const { translations } = useLanguage();

  return <h1>{translations.welcome(name)}</h1>;
}

export type { WelcomeProps };
export default Welcome;
