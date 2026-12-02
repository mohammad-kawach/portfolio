import styles from "../styles/Portfolio.module.css";
import { useState } from "react";
import useLanguageStore from "../store/useLanguageStore";
import { useTranslation } from "react-i18next";

export const Language = () => {
  const { i18n, t } = useTranslation();

  const [showOptions, setShowOptions] = useState(false);

  const { toggleLanguage } = useLanguageStore();

  const toggleOptions = () => {
    setShowOptions(!showOptions);
  };

  const changeLanguage = (lng) => {
    toggleLanguage(lng);
    i18n.changeLanguage(lng);
  };

  return (
    <div>
      <button
        className={styles["language-selection"]}
        onClick={toggleOptions}
        type="button"
        aria-label={t("LanguageSelector")}
        aria-expanded={showOptions}
        aria-controls="language-options"
      >
        <i className={"fa-solid" + " " + "fa-language" + " " + "fa-2x"} aria-hidden="true"></i>
      </button>
      {showOptions && (
        <div className={styles["language-options"]} id="language-options" role="menu">
          <button
            type="button"
            className={i18n.language === "en" ? styles.active : ""}
            aria-pressed={i18n.language === "en"}
            onClick={() => {
              toggleOptions();
              changeLanguage("en");
            }}
          >
            {t("SwitchToEnglish")}
          </button>
          <button
            type="button"
            className={i18n.language === "de" ? styles.active : ""}
            aria-pressed={i18n.language === "de"}
            onClick={() => {
              toggleOptions();
              changeLanguage("de");
            }}
          >
            {t("SwitchToGerman")}
          </button>
        </div>
      )}
    </div>
  );
};
