import styles from "./styles.module.css";

interface Props {
  children: React.ReactNode;
  type?: "submit" | "reset" | "button" | undefined;
  state?: string;
}

const BLOCK_NAME = "c-button";

const Button = ({
  children = "ボタン",
  type = "button",
  state = "default",
}: Props) => {
  return (
    <button type={type}
      className={[
        styles[BLOCK_NAME],
        styles[`${BLOCK_NAME}--${state}`],
      ].filter(Boolean).join(' ')}
    >
      {children}
    </button>
  );
};

export default Button;
