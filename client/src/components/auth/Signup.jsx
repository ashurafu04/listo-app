import { useState } from "react";
import styles from "./Signup.module.css";
import { useNavigate } from "react-router-dom";
import axios from 'axios';

const Signup = () => {
  const navigate = useNavigate();

  // États pour les champs
  const [formData, setFormData] = useState({
    username: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    birthDate: "",
    address: "",
    city: "",
    country: "",
    password: "",
    confirmPassword: "",
  });

  const [profileImage, setProfileImage] = useState(null);
  
  const handleChange = (e) => {
    const updatedFormData = { ...formData, [e.target.name]: e.target.value };
    setFormData(updatedFormData);
    console.log(updatedFormData);
  };

  const signupUser = async (formData, profileImage, navigate) => {
    try {
      // crée un objet FormData pour envoyer à la fois du texte et des fichiers.
      const data = new FormData();
      Object.entries(formData).forEach(([key, value]) => data.append(key, value));
      if (profileImage) data.append('profileImage', profileImage);

      const response = await axios.post('http://localhost:8000/api/signup/', data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      console.log('Success:', response.data);
      navigate('/login');
    } catch (error) {
      // Gestion claire des erreurs
      if (error.response) {
        // Erreur renvoyée par le backend (ex: 400, 500)
        console.error('Backend error:', error.response.data);
      } else if (error.request) {
        // Pas de réponse du serveur
        console.error('No response from server:', error.request);
      } else {
        // Erreur lors de la configuration de la requête
        console.error('Error setting up request:', error.message);
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    signupUser(formData, profileImage, navigate);
  };

  return (
    <div className={styles.container}>
      <div className={styles.signupCard}>
        <div className={styles.leftPanel}>
          <h2>Create Account</h2>

          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.inputGroup}>
              <label className={styles.inputLabel}>Username</label>
              <input
                type="text"
                name="username"
                placeholder="Choose a username"
                className={styles.inputField}
                value={formData.username}
                onChange={handleChange}
              />
            </div>

            <div className={styles.inputGroup}>
              <label className={styles.inputLabel}>Profile Image</label>
              <input
                type="file"
                name="profileImage"
                accept="image/*" // Restrict file selection to image types only (e.g., .jpg, .png, .jpeg)
                className={styles.inputField}
                onChange={(e) => setProfileImage(e.target.files[0])} // Select and store the first chosen image file from the input
              />
            </div>

            <div className={styles.inputRow}>
              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>First Name</label>
                <input
                  type="text"
                  name="firstName"
                  placeholder="First name"
                  className={styles.inputField}
                  value={formData.firstName}
                  onChange={handleChange}
                />
              </div>
              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Last Name</label>
                <input
                  type="text"
                  name="lastName"
                  placeholder="Last name"
                  className={styles.inputField}
                  value={formData.lastName}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className={styles.inputGroup}>
              <label className={styles.inputLabel}>Email</label>
              <input
                type="email"
                name="email"
                placeholder="your@email.com"
                className={styles.inputField}
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className={styles.inputGroup}>
              <label className={styles.inputLabel}>Phone Number</label>
              <input
                type="tel"
                name="phone"
                placeholder="+1234567890"
                className={styles.inputField}
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            <div className={styles.inputGroup}>
              <label className={styles.inputLabel}>Birth Date</label>
              <input
                type="date"
                name="birthDate"
                className={styles.inputField}
                value={formData.birthDate}
                onChange={handleChange}
              />
            </div>

            <div className={styles.inputGroup}>
              <label className={styles.inputLabel}>Address</label>
              <input
                type="text"
                name="address"
                placeholder="Your address"
                className={styles.inputField}
                value={formData.address}
                onChange={handleChange}
              />
            </div>

            <div className={styles.inputRow}>
              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>City</label>
                <input
                  type="text"
                  name="city"
                  placeholder="Your city"
                  className={styles.inputField}
                  value={formData.city}
                  onChange={handleChange}
                />
              </div>
              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Country</label>
                <input
                  type="text"
                  name="country"
                  placeholder="Your country"
                  className={styles.inputField}
                  value={formData.country}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className={styles.inputGroup}>
              <label className={styles.inputLabel}>Password</label>
              <input
                type="password"
                name="password"
                placeholder="••••••••"
                className={styles.inputField}
                value={formData.password}
                onChange={handleChange}
              />
            </div>

            <div className={styles.inputGroup}>
              <label className={styles.inputLabel}>Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                placeholder="••••••••"
                className={styles.inputField}
                value={formData.confirmPassword}
                onChange={handleChange}
              />
            </div>

            <div className={styles.termsContainer}>
              <div className={styles.checkboxContainer}>
                <input type="checkbox" id="terms" className={styles.checkbox} />
                <label htmlFor="terms">
                  I agree to the Terms and Privacy Policy
                </label>
              </div>
            </div>

            <button type="submit" className={styles.signupBtn}>
              Create Account
            </button>
          </form>

          <div className={styles.orText}>Or sign up with</div>

          <div className={styles.socials}>
            {/* Social buttons here (pas modifiés) */}
          </div>

          <div className={styles.loginLink}>
            Already have an account? <span onClick={() => navigate("/login")}>Sign In</span>
          </div>
        </div>

        <div className={styles.rightPanel}>
          <div className={styles.rightContent}>
            <h2>Already Have an Account?</h2>
            <p>
              Sign in to access your account, manage your listings, and continue your
              journey with us.
            </p>
            <button
              className={styles.signInBtn}
              onClick={() => navigate("/login")}
            >
              Sign In
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;