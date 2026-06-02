import { useTranslation } from "react-i18next";
import useThemeStore from "../store/useThemeStore";

const MastersDegree = () => {
  const { t } = useTranslation();
  const { theme } = useThemeStore();

  return (
    <div className="d-flex flex-column flex-md-row justify-content-between mb-5">
      <div className="flex-grow-1">
        <h3 className={`${theme === "dark" ? "dark-theme-heading" : ""} mb-0`}>
          {t("MASTERS_FIELD_OF_STUDY")}{" "}
          <span className="text-primary">/</span> {t("MASTERS_UNIVERSITY")}
        </h3>
        <div className="text-primary subheading mb-3">
          {t("MASTERS_DEGREE_LEVEL")}
        </div>
        <p>{t("MASTERS_DESCRIPTION")}</p>
        <a
          className="text-primary projects-link"
          href="https://www.b-tu.de/en/artificial-intelligence-ms"
          target="_blank"
          rel="noopener noreferrer"
        >
          {t("ViewProgram")}
        </a>
      </div>
      <div className="flex-shrink-0">
        <span className="text-primary">{t("MASTERS_PERIOD")}</span>
      </div>
    </div>
  );
};

export default MastersDegree;
