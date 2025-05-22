import styles from "./Footer.module.css";
import downApp from "../assets/appStore.png";
import downPlay from "../assets/playStore.png";
import mobileApp from "../assets/mobileApp.png";

const Footer = () => {
  return (
    <footer>
      {/* App Download Section */}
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
                {/* Fix 2: Add width and height attributes for better image loading */}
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
      {/* Footer Links Section */}
      <div className={styles.linksSection}>
        <div className={styles.container}>
          <div className={styles.footerColumns}>
            {/* Company Info */}
            <div className={styles.footerColumn}>
              <h3>ListoApp</h3>
              <p>The best place to buy and sell in your local community.</p>
              <div className={styles.socialIcons}>
                <a href="#" aria-label="Facebook">
                  <svg viewBox="0 0 24 24" width="20" height="20">
                    <path
                      fill="currentColor"
                      d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm3 5.5h-1.5c-.55 0-1 .45-1 1v1.5h2.5L14.5 13h-2v7h-3v-7H8V10h1.5V7.5c0-1.93 1.57-3.5 3.5-3.5H15v3.5z"
                    />
                  </svg>
                </a>
                <a href="#" aria-label="Twitter">
                  <svg viewBox="0 0 24 24" width="20" height="20">
                    <path
                      fill="currentColor"
                      d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"
                    />
                  </svg>
                </a>
                <a href="#" aria-label="Instagram">
                  <svg viewBox="0 0 24 24" width="20" height="20">
                    <path
                      fill="currentColor"
                      d="M12 2.16c3.24 0 3.62.01 4.9.07 1.2.05 1.84.25 2.27.42.57.22 1.98.77 2.3 1.91.32 1.14.07 2.27.07 4.9 0 3.24-.01 3.62-.07 4.9-.05 1.2-.25 1.84-.42 2.27-.22.57-.77 1.98-1.91 2.3-1.14.32-2.27.07-4.9.07-3.24 0-3.62-.01-4.9-.07-1.2-.05-1.84-.25-2.27-.42-.57-.22-1.98-.77-2.3-1.91-.32-1.14-.07-2.27-.07-4.9 0-3.24.01-3.62.07-4.9.05-1.2.25-1.84.42-2.27.22-.57.77-1.98 1.91-2.3 1.14-.32 2.27-.07 4.9-.07zM12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.15.63 3.38.94 2.72 1.36 2.06 2.06c-.7.66-1.12 1.32-1.43 2.09C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.9.31.77.73 1.43 1.43 2.09.66.7 1.32 1.12 2.09 1.43.75.3 1.63.5 2.9.56 1.28.06 1.69.07 4.95.07s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.9-.56.77-.31 1.43-.73 2.09-1.43.7-.66 1.12-1.32 1.43-2.09.3-.75.5-1.63.56-2.9.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.9-.31-.77-.73-1.43-1.43-2.09-.66-.7-1.32-1.12-2.09-1.43-.75-.3-1.63-.5-2.9-.56C15.67.01 15.26 0 12 0zm0 5.84C8.6 5.84 5.84 8.6 5.84 12c0 3.4 2.76 6.16 6.16 6.16 3.4 0 6.16-2.76 6.16-6.16 0-3.4-2.76-6.16-6.16-6.16zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm6.4-11.85c-.8 0-1.45.65-1.45 1.45s.65 1.45 1.45 1.45c.8 0 1.45-.65 1.45-1.45s-.65-1.45-1.45-1.45z"
                    />
                  </svg>
                </a>
                <a href="#" aria-label="LinkedIn">
                  <svg viewBox="0 0 24 24" width="20" height="20">
                    <path
                      fill="currentColor"
                      d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"
                    />
                  </svg>
                </a>
              </div>
            </div>

            {/* Categories */}
            <div className={styles.footerColumn}>
              <h3>Categories</h3>
              <ul>
                <li>
                  <a href="#">Computer Equipment</a>
                </li>
                <li>
                  <a href="#">Vehicles</a>
                </li>
                <li>
                  <a href="#">Real Estate</a>
                </li>
                <li>
                  <a href="#">Land</a>
                </li>
                <li>
                  <a href="#">Jobs</a>
                </li>
                <li>
                  <a href="#">Services</a>
                </li>
              </ul>
            </div>

            {/* Quick Links */}
            <div className={styles.footerColumn}>
              <h3>Quick Links</h3>
              <ul>
                <li>
                  <a href="#">About Us</a>
                </li>
                <li>
                  <a href="#">Contact Us</a>
                </li>
                <li>
                  <a href="#">Terms & Conditions</a>
                </li>
                <li>
                  <a href="#">Privacy Policy</a>
                </li>
                <li>
                  <a href="#">FAQ</a>
                </li>
                <li>
                  <a href="#">Sitemap</a>
                </li>
              </ul>
            </div>

            {/* Contact Us */}
            <div className={styles.footerColumn}>
              <h3>Contact Us</h3>
              <ul className={styles.contactList}>
                <li>
                  <span>
                    <svg viewBox="0 0 24 24" width="16" height="16">
                      <path
                        fill="currentColor"
                        d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"
                      />
                    </svg>
                  </span>
                  123 Main Street, New York, NY 10001
                </li>
                <li>
                  <span>
                    <svg viewBox="0 0 24 24" width="16" height="16">
                      <path
                        fill="currentColor"
                        d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"
                      />
                    </svg>
                  </span>
                  info@ListoApp.com
                </li>
                <li>
                  <span>
                    <svg viewBox="0 0 24 24" width="16" height="16">
                      <path
                        fill="currentColor"
                        d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"
                      />
                    </svg>
                  </span>
                  +1 (555) 123-4567
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Section */}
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
    </footer>
  );
};

export default Footer;
