import styles from "../../layouts/Footer.module.css";

const QuickLinks = () => {
  const links = [
    "About Us",
    "Contact Us",
    "Terms & Conditions",
    "Privacy Policy",
    "FAQ",
    "Sitemap",
  ];

  return (
    <div className={styles.footerColumn}>
      <h3>Quick Links</h3>
      <ul>
        {links.map((link, index) => (
          <li key={index}>
            <a href="#">{link}</a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default QuickLinks;