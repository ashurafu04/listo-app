import styles from "../../layouts/Footer.module.css";

const FooterCategories = () => {
  const categories = [
    "Computer Equipment",
    "Vehicles",
    "Real Estate",
    "Land",
    "Jobs",
    "Services",
  ];

  return (
    <div className={styles.footerColumn}>
      <h3>Categories</h3>
      <ul>
        {categories.map((category, index) => (
          <li key={index}>
            <a href="#">{category}</a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FooterCategories;