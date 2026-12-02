import styles from "../styles/Portfolio.module.css";
import { useTranslation } from "react-i18next";
import useThemeStore from "../store/useThemeStore";

const MastersDegree = () => {
  const { t } = useTranslation();
  const { theme } = useThemeStore();

  return (
    <div className={`${styles["d-flex"]} ${styles["flex-column"]} ${styles["flex-md-row"]} ${styles["justify-content-between"]} ${styles["mb-5"]}`}>
      <div className={styles["flex-grow-1"]}>
        <h3 className={`${theme === "dark" ? styles["dark-theme-heading"] : ""} ${styles["mb-0"]}`}>
          {t("MASTERS_FIELD_OF_STUDY")}{" "}
          <span className={styles["text-primary"]}>/</span> {t("MASTERS_UNIVERSITY")}
        </h3>
        <div className={`${styles["text-primary"]} ${styles.subheading} ${styles["mb-3"]}`}>
          {t("MASTERS_DEGREE_LEVEL")}
        </div>
        <p>{t("MASTERS_DESCRIPTION")}</p>
        <a
          className={`${styles["text-primary"]} ${styles["projects-link"]}`}
          href="https://www.b-tu.de/en/artificial-intelligence-ms"
          target="_blank"
          rel="noopener noreferrer"
        >
          {t("ViewProgram")}
        </a>
      </div>
      <div className={styles["flex-shrink-0"]}>
        <span className={styles["text-primary"]}>{t("MASTERS_PERIOD")}</span>
      </div>
    </div>
  );
};

export default MastersDegree;
