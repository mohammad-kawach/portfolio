import styles from "../styles/Portfolio.module.css";
import { useTranslation } from "react-i18next";
import useThemeStore from "../store/useThemeStore";
import BachelorsDegree from "./BachelorsDegree";
import MastersDegree from "./MastersDegree";

const Education = () => {
  const { t } = useTranslation();

  const { theme } = useThemeStore();

  return (
    <section className={styles["resume-section"]} id="education">
      <div className={styles["resume-section-content"]}>
        <h2 className={`${theme === "dark" ? styles["dark-theme-heading"] : ""} ${styles["mb-5"]}`}>
          {t("Education")}
        </h2>
        <MastersDegree />
        <BachelorsDegree />
      </div>
    </section>
  );
};

export default Education;
