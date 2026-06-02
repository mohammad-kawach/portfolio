import { useTranslation } from "react-i18next";
import PropTypes from "prop-types";
import useThemeStore from "../store/useThemeStore";

const Projects = ({ display = "" }) => {
  const { t } = useTranslation();
  const { theme } = useThemeStore();

  const projects = [
    {
      title: "InfluenceNet Mini / Power Index Learning",
      description: t("powerIndexLearning.description"),
      technologies: ["Python", "NumPy", "Pandas", "Matplotlib", "ML"],
      githubLink: "https://github.com/mohammad-kawach/power-index-learning",
    },
  ];

  return (
    <section className={`${display} resume-section`} id="projects">
      <div className="resume-section-content">
        <h2 className={`${theme === "dark" ? "dark-theme-heading" : ""} mb-5`}>
          {t("Projects")}
        </h2>
        <div className="row">
          {projects.map((project, index) => (
            <div key={index} className="col-md-6 mb-4">
              <div
                className={`card project-card h-100 ${
                  theme === "dark" ? "project-card-dark" : ""
                }`}
              >
                <div className="project-ml-visual" aria-hidden="true">
                  <div className="project-ml-node">q</div>
                  <div className="project-ml-bar project-ml-bar-one"></div>
                  <div className="project-ml-bar project-ml-bar-two"></div>
                  <div className="project-ml-bar project-ml-bar-three"></div>
                  <div className="project-ml-output">0.018 MAE</div>
                </div>
                <div className="card-body">
                  <h5 className="card-title">{project.title}</h5>
                  <p className="card-text">{project.description}</p>
                  <div className="technologies mb-3">
                    {project.technologies.map((tech, i) => (
                      <span key={i} className="badge bg-primary me-2">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="d-flex justify-content-end">
                    <a
                      href={project.githubLink}
                      className="btn btn-secondary"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t("ViewCode")}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

Projects.propTypes = {
  display: PropTypes.string,
};

export default Projects;
