import styles from "../styles/Portfolio.module.css";
import { useEffect, useRef, useState } from "react";
import personal from "../assets/img/profile-pic.png";
import ThemeToggler from "./ThemeToggler";
import { useTranslation } from "react-i18next";

const Navigation = () => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const navigationRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleOutsidePointerDown = (event) => {
      if (navigationRef.current && !navigationRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleOutsidePointerDown, true);

    return () => {
      document.removeEventListener("pointerdown", handleOutsidePointerDown, true);
    };
  }, [isOpen]);

  const navItems = [
    { href: "#about", label: t("About") },
    { href: "#experience", label: t("Experience") },
    { href: "#projects", label: t("Projects") },
    { href: "#education", label: t("Education") },
    { href: "#skills", label: t("Skills") },
    { href: "#interests", label: t("Interests") },
    { href: "#contact", label: t("Contact_Me") },
  ];

  return (
    <nav
      ref={navigationRef}
      className={`${styles.navbar} ${styles["navbar-expand-lg"]} ${styles["navbar-dark"]} ${styles["bg-primary"]} ${styles["fixed-top"]}`}
      id="sideNav"
    >
      <a className={styles["navbar-brand"] + " " + "js-scroll-trigger"} href="#page-top">
        <span className={`${styles["d-block"]} ${styles["d-lg-none"]}`}>Mohammad Kawash</span>
        <span className={`${styles["d-none"]} ${styles["d-lg-block"]}`}>
          <img
            className={`${styles["img-fluid"]} ${styles["img-profile"]} ${styles["rounded-circle"]} ${styles["mx-auto"]} ${styles["mb-2"]}`}
            src={personal}
            alt={t("profilePhotoAlt")}
          />
        </span>
      </a>
      <button
        className={styles["navbar-toggler"]}
        type="button"
        aria-controls="navbarResponsive"
        aria-expanded={isOpen}
        aria-label={t("ToggleNavigation")}
        onClick={() => setIsOpen((current) => !current)}
      >
        <span className={styles["navbar-toggler-icon"]}></span>
      </button>
      <div
        className={`${styles.collapse} ${styles["navbar-collapse"]} ${isOpen ? styles.show : ""}`}
        id="navbarResponsive"
      >
        <ul className={styles["navbar-nav"]}>
          {navItems.map((item) => (
            <li className={styles["nav-item"]} key={item.href}>
              <a
                className={styles["nav-link"] + " " + "js-scroll-trigger"}
                href={item.href}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            </li>
          ))}
          <li className={`${styles["nav-item"]} ${styles["nav-utility"]}`}>
            <ThemeToggler />
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navigation;
