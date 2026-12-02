import styles from "../styles/Portfolio.module.css";
import { useTranslation } from "react-i18next";
import useThemeStore from "../store/useThemeStore";
const BachelorsDegree = () => {
  const { t } = useTranslation();

  const { theme } = useThemeStore();

  return (
    <div className={`${styles["d-flex"]} ${styles["flex-column"]} ${styles["flex-md-row"]} ${styles["justify-content-between"]} ${styles["mb-5"]}`}>
      <div className={styles["flex-grow-1"]}>
        <h3 className={`${theme === "dark" ? styles["dark-theme-heading"] : ""} ${styles["mb-0"]}`}>
          {t("BACHELORS_FIELD_OF_STUDY")}{" "}
          <span className={styles["text-primary"]}>/</span> {t("BACHELORS_UNIVERSITY")}
        </h3>
        <div className={`${styles["text-primary"]} ${styles.subheading} ${styles["mb-3"]}`}>
          {t("BACHELORS_DEGREE_LEVEL")}
        </div>
        <p>{t("BACHELORS_DESCRIPTION")}</p>
        <strong className={styles["text-primary"]}>
          {t("Graduation_Percentage")}: {t("BACHELORS_PERCENTAGE")}
        </strong>
      </div>
      <div className={styles["flex-shrink-0"]}>
        <span className={styles["text-primary"]}>{t("BACHELORS_PERIOD")}</span>
      </div>
    </div>
  );
};

export default BachelorsDegree;
