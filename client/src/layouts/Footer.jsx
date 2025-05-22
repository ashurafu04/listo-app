import styles from "./Footer.module.css";
import AppDownloadSection from "../components/footer/AppDownloadSection";
import FooterLinks from "../components/footer/FooterLinks";
import CopyrightSection from "../components/footer/CopyrightSection";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <AppDownloadSection />
      <FooterLinks />
      <CopyrightSection />
    </footer>
  );
};

export default Footer;
