type ButtonVariant = "red" | "purple" | "orange";

type ButtonProps = {
  text: string;
  onPress: () => void;
  variant?: ButtonVariant;
  type?: "button" | "submit";
};

function Button({
  text,
  onPress,
  variant = "purple",
  type = "button",
}: ButtonProps) {
  return (
    <button
      className={`button button--${variant}`}
      onClick={onPress}
      type={type}
    >
      <span>{text}</span>
    </button>
  );
}

export type { ButtonProps, ButtonVariant };
export default Button;
