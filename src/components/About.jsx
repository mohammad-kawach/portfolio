import styles from "../styles/Portfolio.module.css";
import useThemeStore from "../store/useThemeStore";
import SocialIcons from "./SocialIcons";
import CodewarsBadge from "./CodewarsBadge";
import personal from "../assets/img/profile-pic.png";
import { useTranslation } from "react-i18next";

const About = () => {
  const { t } = useTranslation();

  const { theme } = useThemeStore();

  const heroHighlights = [
    {
      value: t("heroHighlightExperienceValue"),
      label: t("heroHighlightExperienceLabel"),
    },
    {
      value: t("heroHighlightProductsValue"),
      label: t("heroHighlightProductsLabel"),
    },
    {
      value: t("heroHighlightStudiesValue"),
      label: t("heroHighlightStudiesLabel"),
    },
  ];

  const heroMeta = [
    t("CurrentRoleText"),
    t("BasedInText"),
    t("CurrentFocusText"),
  ];

  return (
    <section className={`${styles["resume-section"]} ${styles["hero-section"]}`} id="about">
      <div className={styles["resume-section-content"]}>
        <div className={styles["hero-layout"]}>
          <div className={styles["hero-copy"]}>
            <p className={styles.eyebrow}>{t("heroEyebrow")}</p>
            <div className={styles["grid-container"]}>
              <span className={styles["d-lg-none"]}>
                <img
                  className={`${styles["img-fluid"]} ${styles["img-profile"]} ${styles["rounded-circle"]} ${styles["mx-auto"]} ${styles["mb-2"]}`}
                  src={personal}
                  alt={t("profilePhotoAlt")}
                />
              </span>
              <div className="info">
                <h1
                  className={`${theme === "dark" ? styles["dark-theme-heading"] : ""} ${styles["mb-0"]}`}
                >
                  Mohammad
                  <span className={styles["text-primary"]}>&nbsp;Kawash</span>
                </h1>
                <div className={`${styles.subheading} ${styles["hero-subheading"]} ${styles["mb-4"]}`}>
                  {t("profession")}
                </div>
              </div>
            </div>
            <ul className={styles["hero-meta"]} aria-label={t("ProfileSummary")}>
              {heroMeta.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className={`${styles.lead} ${styles["hero-lead"]} ${styles["mb-4"]}`}>{t("aboutMe")}</p>
            <div className={`${styles["hero-actions"]} ${styles["mb-4"]}`}>
              <a className={`${styles.btn} ${styles["btn-primary"]}`} href="#projects">
                {t("heroPrimaryAction")}
              </a>
              <a
                className={`${styles.btn} ${styles["btn-outline-primary"]}`}
                href="mailto:mohammad.kawash@proton.me"
              >
                {t("heroSecondaryAction")}
              </a>
            </div>
            <div className={styles["hero-highlights"]} aria-label={t("heroHighlights")}>
              {heroHighlights.map((highlight) => (
                <div
                  className={`${styles["hero-highlight"]} ${theme === "dark" ? styles["hero-highlight-dark"] : ""}`}
                  key={highlight.label}
                >
                  <strong>{highlight.value}</strong>
                  <span>{highlight.label}</span>
                </div>
              ))}
            </div>
            <CodewarsBadge />
            <SocialIcons />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
