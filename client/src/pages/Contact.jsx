import { useForm, ValidationError } from "@formspree/react";
import styles from "./Contact.module.css";
import PageHero from "../components/shared/PageHero";
import InfoCard from "../components/shared/InfoCard";

const Contact = () => {
  const [state, handleSubmit] = useForm("xkgbgrpo");

  return (
    <div className={styles.contactContainer}>
      <PageHero
        title="Get in Touch"
        description="Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible."
      />

      <div className={styles.contentWrapper}>
        <section className={styles.contactInfo}>
          <InfoCard icon="fa-envelope" title="Email Us">
            <p>contact@listo.com</p>
            <p>support@listo.com</p>
          </InfoCard>

          <InfoCard icon="fa-clock" title="Working Hours">
            <p>Monday - Friday</p>
            <p>9:00 AM - 6:00 PM</p>
          </InfoCard>

          <InfoCard icon="fa-location-dot" title="Office">
            <p>123 Business Avenue</p>
            <p>New York, NY 10001</p>
          </InfoCard>
        </section>

        <section className={styles.formSection}>
          {state.succeeded ? (
            <div className={styles.successMessage}>
              <div className={styles.successIcon}>
                <i className="fas fa-check-circle"></i>
              </div>
              <h2>Thank You!</h2>
              <p>
                Your message has been sent successfully. We'll get back to you
                soon.
              </p>
            </div>
          ) : (
            <>
              <h2>Send us a Message</h2>
              <form onSubmit={handleSubmit} className={styles.contactForm}>
                <div className={styles.formGroup}>
                  <label htmlFor="name">Full Name</label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    required
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="email">Email Address</label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="Enter your email address"
                    required
                  />
                  <ValidationError
                    prefix="Email"
                    field="email"
                    errors={state.errors}
                    className={styles.errorMessage}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="subject">Subject</label>
                  <input
                    id="subject"
                    type="text"
                    name="subject"
                    placeholder="What is this regarding?"
                    required
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder="Write your message here..."
                    rows="6"
                    required
                  />
                  <ValidationError
                    prefix="Message"
                    field="message"
                    errors={state.errors}
                    className={styles.errorMessage}
                  />
                </div>

                <button
                  type="submit"
                  disabled={state.submitting}
                  className={styles.submitButton}
                >
                  {state.submitting ? (
                    <span className={styles.submitting}>
                      <i className="fas fa-spinner fa-spin"></i> Sending...
                    </span>
                  ) : (
                    "Send Message"
                  )}
                </button>
              </form>
            </>
          )}
        </section>
      </div>
    </div>
  );
};

export default Contact;
