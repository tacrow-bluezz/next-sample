import Input from "@/components/atoms/Input";

interface Props {
  text: React.ReactNode;
  name?: string;
  state?: string;
  className?: string;
}

const CheckBox = ({
  text = "チェックボックス",
  name = "",
  state = "default",
  className = "",
}: Props) => {
  return (
    <div className={`c-button c-${state} ${className}`}>
      <Input type="checkbox" id={name} name={name} />
      <label htmlFor={name}>{text}</label>
    </div>
  );
};

export default CheckBox;
