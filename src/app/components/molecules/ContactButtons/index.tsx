import Button from "@/components/atoms/Button";
import styles from "./styles.module.css";

const RequestForInformation = () => {
  return (
    <div className={styles["c-contact-buttons"]}>
      <Button type="button" state="urgency">
        <span className="u-pc">緊急の方はこちら</span>
        <span className="u-sp">お急ぎの方</span>
      </Button>
      <Button type="button" state="contact">
        資料請求（無料）
      </Button>
    </div>
  );
};

export default RequestForInformation;

