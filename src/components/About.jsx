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
    <section className="resume-section hero-section" id="about">
      <div className="resume-section-content">
        <div className="hero-layout">
          <div className="hero-copy">
            <p className="eyebrow">{t("heroEyebrow")}</p>
            <div className="grid-container">
              <span className="d-lg-none">
                <img
                  className="img-fluid img-profile rounded-circle mx-auto mb-2"
                  src={personal}
                  alt={t("profilePhotoAlt")}
                />
              </span>
              <div className="info">
                <h1
                  className={`${
                    theme === "dark" ? "dark-theme-heading" : ""
                  } mb-0`}
                >
                  Mohammad
                  <span className="text-primary">&nbsp;Kawash</span>
                </h1>
                <div className="subheading hero-subheading mb-4">
                  {t("profession")}
                </div>
              </div>
            </div>
            <ul className="hero-meta" aria-label={t("ProfileSummary")}>
              {heroMeta.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="lead hero-lead mb-4">{t("aboutMe")}</p>
            <div className="hero-actions mb-4">
              <a className="btn btn-primary" href="#projects">
                {t("heroPrimaryAction")}
              </a>
              <a
                className="btn btn-outline-primary"
                href="mailto:mohammad.kawash@proton.me"
              >
                {t("heroSecondaryAction")}
              </a>
            </div>
            <div className="hero-highlights" aria-label={t("heroHighlights")}>
              {heroHighlights.map((highlight) => (
                <div
                  className={`hero-highlight ${
                    theme === "dark" ? "hero-highlight-dark" : ""
                  }`}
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
