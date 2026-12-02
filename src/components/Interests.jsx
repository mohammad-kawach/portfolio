import styles from "../styles/Portfolio.module.css";
import useThemeStore from "../store/useThemeStore";
import { useTranslation } from "react-i18next";

const Interests = () => {
  const { theme } = useThemeStore();
  const { t } = useTranslation();
  const paragraphs = t("InterestsDescription").split("\n\n");

  return (
    <section className={styles["resume-section"]} id="interests">
      <div className={styles["resume-section-content"]}>
        <h2 className={`${theme === "dark" ? styles["dark-theme-heading"] : ""} ${styles["mb-5"]}`}>
          {t("Interests")}
        </h2>
        {paragraphs.map((paragraph, index) => (
          <p
            className={index === paragraphs.length - 1 ? styles["mb-0"] : ""}
            key={paragraph}
          >
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  );
};

export default Interests;
