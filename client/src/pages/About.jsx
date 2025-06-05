import styles from './About.module.css';
import logo from '../assets/listo-logo.png';
import PageHero from '../components/shared/PageHero';
import InfoCard from '../components/shared/InfoCard';

const About = () => {
  return (
    <div className={styles.aboutContainer}>
      <section className={styles.hero}>
        <img src={logo} alt="Listo Logo" className={styles.heroLogo} />
        <p>Your trusted platform for buying and selling in your community</p>
      </section>

      <section className={styles.content}>
        <div className={styles.missionSection}>
          <h2>Our Mission</h2>
          <p>
            At Listo, we're committed to creating a safe and efficient marketplace
            where people can buy and sell with confidence. Our platform connects
            local communities and empowers individuals to make the most of their
            resources.
          </p>
        </div>

        <div className={styles.featuresGrid}>
          <InfoCard icon="fa-users" title="Community First">
            <p>Building trusted connections in your local area</p>
          </InfoCard>

          <InfoCard icon="fa-check-circle" title="Verified Users">
            <p>User verification system for added safety</p>
          </InfoCard>

          <InfoCard icon="fa-headset" title="24/7 Support">
            <p>Always here to help with your needs</p>
          </InfoCard>
        </div>

        <div className={styles.statsSection}>
          <div className={styles.statItem}>
            <span className={styles.statNumber}>1M+</span>
            <span className={styles.statLabel}>Active Users</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statNumber}>5M+</span>
            <span className={styles.statLabel}>Listed Items</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statNumber}>100+</span>
            <span className={styles.statLabel}>Cities</span>
          </div>
        </div>

        <div className={styles.valuesSection}>
          <h2>Our Values</h2>
          <div className={styles.valuesGrid}>
            <InfoCard icon="fa-shield-alt" title="Trust & Safety">
              <p>We prioritize creating a secure environment for all users</p>
            </InfoCard>

            <InfoCard icon="fa-lightbulb" title="Innovation">
              <p>Constantly improving our platform with the latest technology</p>
            </InfoCard>

            <InfoCard icon="fa-leaf" title="Sustainability">
              <p>Promoting responsible consumption through second-hand trading</p>
            </InfoCard>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About; 