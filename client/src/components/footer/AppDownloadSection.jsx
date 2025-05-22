import styles from "../../layouts/Footer.module.css";
import downApp from "../../assets/appStore.png";
import downPlay from "../../assets/playStore.png";
import mobileApp from "../../assets/mobileApp.png";

const AppDownloadSection = () => {
  return (
    <div className={styles.downloadSection}>
      <div className={styles.container}>
        <div className={styles.downloadContent}>
          <div className={styles.downloadText}>
            <h2>Our Mobile App is coming soon!</h2>
            <p>
              Get the best classified ads experience on the go. Post ads, chat
              with sellers, and browse listings anytime, anywhere.
            </p>

            <div className={styles.storeButtons}>
              <a href="#" className={styles.appStoreBtn}>
                <img
                  src={downApp}
                  alt="Download on the App Store"
                  width="180"
                  height="80"
                />
              </a>
              <a href="#" className={styles.googlePlayBtn}>
                <img
                  src={downPlay}
                  alt="Get it on Google Play"
                  width="180"
                  height="80"
                />
              </a>
            </div>
          </div>

          <div className={styles.appImage}>
            <img src={mobileApp} alt="Mobile App" width="250" height="450" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppDownloadSection;