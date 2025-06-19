import logo from "../assets/listo-logo.png";
import styles from "./Navbar.module.css";
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className={styles.navbar}>
      <Link to="/" className={styles.logo}>
        <img src={logo} alt="Listo App Logo" className={styles.logoImg} />
      </Link>

      <div className={styles.navLinks}>
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? `${styles.navLink} ${styles.active}` : styles.navLink
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/categories"
          className={({ isActive }) =>
            isActive ? `${styles.navLink} ${styles.active}` : styles.navLink
          }
        >
          Categories
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive ? `${styles.navLink} ${styles.active}` : styles.navLink
          }
        >
          About
        </NavLink>
        <NavLink
          to="/contact"
          className={({ isActive }) =>
            isActive ? `${styles.navLink} ${styles.active}` : styles.navLink
          }
        >
          Contact
        </NavLink>
      </div>

      <div className={styles.actions}>
        <NavLink
          to="/favorites"
          className={styles.navLink}
          aria-label="Favorites"
          title="Favorites"
        >
          <i className="far fa-heart"></i>
        </NavLink>
        <NavLink
          to="/notifications"
          className={styles.navLink}
          aria-label="Notifications"
          title="Notifications"
        >
          <i className="far fa-bell"></i>
        </NavLink>
        <NavLink to="/login" className={styles.navLink}>
          Log in
        </NavLink>
        <Link to="/post-ad" className={styles.postAd}>
          Post an Ad
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;

/*import logo from '../assets/listo-logo.png';
import './Navbar.css';
import {Link, NavLink} from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        <img src={logo} alt="Listo App Logo" className="logo-img" />
      </Link>

      <div className="nav-links">
        <NavLink to="/" className="nav-link">Home</NavLink>
        <NavLink to="/categories" className="nav-link">Categories</NavLink>
        <NavLink to="/about" className="nav-link">About</NavLink>
        <NavLink to="/contact" className="nav-link">Contact</NavLink>
      </div>

      <div className="actions">
        <NavLink to="/favorites" className="nav-link" aria-label="Favorites" title="Favorites">
          <i className="far fa-heart"></i>
        </NavLink>
        <NavLink to="/notifications" className="nav-link" aria-label="Notifications" title="Notifications">
          <i className="far fa-bell"></i>
        </NavLink>
        <NavLink to="/login" className="nav-link">Log in</NavLink>
        <Link to="/" className="post-ad">Post an Ad</Link>
      </div>
      
    </nav>
  );
};

export default Navbar;*/
