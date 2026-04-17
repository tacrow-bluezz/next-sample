import Link from "next/link";
import styles from "./styles.module.css";

interface PopoverProps {
  id: string;
  label: string;
  positionAnchor: string;
  onClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
}

const num = 8;

const Popover = ({ id, label, positionAnchor, onClick }: PopoverProps) => {
  return (
    <div
      id={id}
      popover="auto"
      className={styles["c-popover"]}
      style={{
        positionAnchor,
        positionArea: "bottom",
      }}
      onClick={onClick}
    >
      <div className={styles["c-sub-menu"]}>
        { label }
        <ul className={styles["c-sub-menu-container"]}>
          {[...Array(num)].map((_, i) => (
            <li className={styles["c-sub-menu-container__item"]} key={i}>
              <Link href="#"> 
                <div className={styles["link-img"]}></div>
                <div className={styles["text"]}>リンクテキスト</div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Popover;
