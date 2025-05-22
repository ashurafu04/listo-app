import styles from "../../layouts/Footer.module.css";

const CopyrightSection = () => {
  return (
    <div className={styles.copyrightSection}>
      <div className={styles.container}>
        <div className={styles.copyrightContent}>
          <p>© 2025 ListoApp. All rights reserved.</p>
          <div className={styles.legalLinks}>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Cookie Policy</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CopyrightSection;