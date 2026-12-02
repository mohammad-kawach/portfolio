import styles from "../styles/Portfolio.module.css";
import { useTranslation } from "react-i18next";
import useThemeStore from "../store/useThemeStore";
import ContactForm from "./ContactForm";

const Contact = () => {
  const { t } = useTranslation();

  const { theme } = useThemeStore();

  return (
    <section className={styles["resume-section"]} id="contact">
      <div className={styles["resume-section-content"]}>
        <h2 className={`${theme === "dark" ? styles["dark-theme-heading"] : ""} ${styles["mb-3"]}`}>
          {t("ContactMe")}
        </h2>
        <p className={styles["section-intro"]}>{t("sendMeMessage")}</p>
        <ContactForm />
      </div>
    </section>
  );
};

export default Contact;
