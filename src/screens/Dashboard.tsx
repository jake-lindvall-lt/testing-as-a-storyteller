import { useState } from "react";
import Button from "../components/Button";
import TextInput from "../components/TextInput";
import Welcome from "../components/Welcome";
import { useLanguage } from "../contexts/useLanguage";
import type { Role } from "../types/role";

type DashboardProps = {
  role: Role;
  onBack: () => void;
};

function Dashboard({ role, onBack }: DashboardProps) {
  const [message, setMessage] = useState("");
  const [submissions, setSubmissions] = useState<string[]>([]);
  const { translations } = useLanguage();

  function handleSubmit() {
    const trimmedMessage = message.trim();

    if (!trimmedMessage) {
      return;
    }

    setSubmissions((currentSubmissions) => [
      ...currentSubmissions,
      trimmedMessage,
    ]);
    setMessage("");
  }

  return (
    <section className="screen">
      <div className="screen__header">
        <Button text={translations.back()} variant="purple" onPress={onBack} />
      </div>

      <div className="stack">
        {role === "CHAD" && <Welcome name={role} />}
        <p className="lede">{translations.dashboardLede(role)}</p>
      </div>

      <div className="stack">
        <TextInput
          text={translations.message()}
          state={message}
          setState={setMessage}
          placeholder={translations.messagePlaceholder(role)}
        />
        <Button
          text={translations.submit()}
          variant="orange"
          onPress={handleSubmit}
        />
        <ul className="submission-list">
          {submissions.map((submission, index) => (
            <li key={`${submission}-${index}`}>{submission}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export type { DashboardProps };
export default Dashboard;
