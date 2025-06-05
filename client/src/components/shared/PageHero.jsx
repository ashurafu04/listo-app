import styles from './PageHero.module.css';

const PageHero = ({ title, description }) => {
  return (
    <section className={styles.hero}>
      <h1>{title}</h1>
      <p>{description}</p>
    </section>
  );
};

export default PageHero; 