type InputType = NonNullable<
  React.InputHTMLAttributes<HTMLInputElement>["type"]
>;

interface Props {
  type: InputType;
  id?: string;
  name?: string;
  value?: string | number;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
  required?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const Input = ({
  type = "text",
  id = "",
  name = "",
  value = "",
  placeholder = "",
  className = "",
  disabled = false,
  required = false,
  onChange,
}: Props) => {
  return (
    <input
      type={type}
      value={value}
      id={id}
      name={name}
      placeholder={placeholder}
      className={className}
      disabled={disabled}
      required={required}
      onChange={onChange}
    />
  );
};

export default Input;
