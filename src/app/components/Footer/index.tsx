import styles from "./styles.module.css";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.content}>Foooter Contents</div>
      <div className={`${styles.copyright} u-fs-14 u-fs-12`}>
        Copyright © next-app All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
