import styles from "../../layouts/Footer.module.css";
import SocialIcons from "./SocialIcons";

const CompanyInfo = () => {
  return (
    <div className={styles.footerColumn}>
      <h3>ListoApp</h3>
      <p>The best place to buy and sell in your local community.</p>
      <SocialIcons />
    </div>
  );
};

export default CompanyInfo;