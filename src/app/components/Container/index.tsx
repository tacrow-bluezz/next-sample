import style from "./styles.module.css";

interface Props {
  children: React.ReactNode;
  bg?: string;
}

const BLOCK_NAME = "c-container";

const Container = ({ children, bg }: Props) => {
  return (
    <section 
      className={[
        style[BLOCK_NAME],
        style[`${BLOCK_NAME}--${bg}`],
      ].filter(Boolean).join(' ')}>
      <div className={style[`${BLOCK_NAME}__wrap`]}>{children}</div>
    </section>
  );
};

export default Container;
