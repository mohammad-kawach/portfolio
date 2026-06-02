import PropTypes from "prop-types";
import useThemeStore from "../store/useThemeStore";
import { useTranslation } from "react-i18next";

const ExperienceCompany = (props) => {
  const { t } = useTranslation();

  const { theme } = useThemeStore();
  const projectItems = Array.isArray(props.projects) ? props.projects : [];
  const projectLink = typeof props.projects === "string" ? props.projects : null;

  return (
    <div className="d-flex flex-column flex-md-row justify-content-between mb-5">
      <div className="flex-grow-1">
        <h3 className={`${theme === "dark" ? "dark-theme-heading" : ""} mb-0`}>
          {props.companyName}
        </h3>
        {props.location && (
          <h5 className="subheading mb-2 text-primary">{t(props.location)}</h5>
        )}
        <div className="subheading mb-2 text-primary">{t(props.position)}</div>
        <div className="flex-shrink-0 mb-2">
          <span className="text-primary">{t(props.period)}</span>
        </div>
        <p>{t(props.description)}</p>
        {props.certificateName && (
          <a
            className="btn btn-secondary mb-3"
            href={props.certificateURL}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t(props.certificateName)}
          </a>
        )}
        {projectLink && (
          <a
            className="text-primary projects-link"
            href={projectLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("Projects")}
          </a>
        )}
        {projectItems.length > 0 && (
          <div className="experience-project-grid">
            {projectItems.map((project) => (
              <article
                className={`experience-project ${
                  theme === "dark" ? "experience-project-dark" : ""
                }`}
                key={project.NAME}
              >
                {project.IMAGES?.length > 0 && (
                  <div className="experience-project-images">
                    {project.IMAGES.map((image) => (
                      <img
                        src={image}
                        alt={t(project.ALT)}
                        loading="lazy"
                        key={image}
                      />
                    ))}
                  </div>
                )}
                <div className="experience-project-body">
                  <h4
                    className={`${
                      theme === "dark" ? "dark-theme-heading" : ""
                    } experience-project-title`}
                  >
                    {t(project.NAME)}
                  </h4>
                  <p>{t(project.DESCRIPTION)}</p>
                  {project.URL && (
                    <a
                      className="text-primary projects-link"
                      href={project.URL}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t("ViewProject")}
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

ExperienceCompany.propTypes = {
  companyName: PropTypes.string.isRequired,
  location: PropTypes.string,
  position: PropTypes.string.isRequired,
  period: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  certificateName: PropTypes.string,
  projects: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.arrayOf(
      PropTypes.shape({
        NAME: PropTypes.string.isRequired,
        DESCRIPTION: PropTypes.string.isRequired,
        URL: PropTypes.string,
        IMAGES: PropTypes.arrayOf(PropTypes.string),
        ALT: PropTypes.string,
      })
    ),
  ]),
  certificateURL: PropTypes.string,
};

export default ExperienceCompany;
