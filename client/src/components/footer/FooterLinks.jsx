import styles from "../../layouts/Footer.module.css";
import CompanyInfo from "./CompanyInfo";
import FooterCategories from "./FooterCategories";
import QuickLinks from "./QuickLinks";
import ContactInfo from "./ContactInfo";

const FooterLinks = () => {
  return (
    <div className={styles.linksSection}>
      <div className={styles.container}>
        <div className={styles.footerColumns}>
          <CompanyInfo />
          <FooterCategories />
          <QuickLinks />
          <ContactInfo />
        </div>
      </div>
    </div>
  );
};

export default FooterLinks;