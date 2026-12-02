import styles from "../styles/Portfolio.module.css";
import PropTypes from "prop-types";
import useThemeStore from "../store/useThemeStore";
import { useTranslation } from "react-i18next";

const ExperienceCompany = (props) => {
  const { t } = useTranslation();

  const { theme } = useThemeStore();

  return (
    <div className={`${styles["d-flex"]} ${styles["flex-column"]} ${styles["flex-md-row"]} ${styles["justify-content-between"]} ${styles["mb-5"]}`}>
      <div className={styles["flex-grow-1"]}>
        <h3 className={`${theme === "dark" ? styles["dark-theme-heading"] : ""} ${styles["mb-0"]}`}>
          {props.certificateName}
        </h3>
        <h5 className={`${styles.subheading} ${styles["mb-2"]} ${styles["text-primary"]}`}>
          {t(props.certificateSource)}
        </h5>
        {/* <div className="subheading mb-2 text-primary">{t(props.position)}</div> */}
        {/* <div className="flex-shrink-0 mb-2">
          <span className="text-primary">{t(props.period)}</span>
        </div> */}
        <p>{t(props.description)}</p>
        <a
          className={`${styles.btn} ${styles["btn-secondary"]} ${styles["mb-3"]}`}
          href={props.certificateURL}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t(props.certificateName)}
        </a>
      </div>
    </div>
  );
};

ExperienceCompany.propTypes = {
  certificateName: PropTypes.string.isRequired,
  certificateSource: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  certificateURL: PropTypes.string,
};

export default ExperienceCompany;
