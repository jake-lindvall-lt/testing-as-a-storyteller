import type { Dispatch, SetStateAction } from "react";

type TextInputProps = {
  text: string;
  state: string;
  setState: Dispatch<SetStateAction<string>>;
  placeholder?: string;
};

function TextInput({ text, state, setState, placeholder }: TextInputProps) {
  return (
    <label className="field">
      <span className="field__label">{text}</span>
      <input
        className="input"
        type="text"
        value={state}
        placeholder={placeholder}
        onChange={(event) => setState(event.target.value)}
      />
    </label>
  );
}

export type { TextInputProps };
export default TextInput;
