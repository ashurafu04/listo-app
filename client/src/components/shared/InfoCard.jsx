import styles from './InfoCard.module.css';

const InfoCard = ({ icon, title, children }) => {
  return (
    <div className={styles.infoCard}>
      <div className={styles.infoIcon}>
        <i className={`fas ${icon}`}></i>
      </div>
      <h3>{title}</h3>
      {children}
    </div>
  );
};

export default InfoCard; 