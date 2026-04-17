import ContactButtons from "@/components/molecules/ContactButtons";
import styles from "./styles.module.css";

const RequestForInformation = () => {
  return (
    <div className={styles["c-request-for-information"]}>
      <div className={styles["c-request-for-information-time"]}>
        <span>00:00</span>&nbsp;現在､ご依頼ご相談<br className="is-sp"/>すぐにご案内出来ます
      </div>
      <ContactButtons />
    </div>
  );
};

export default RequestForInformation;

