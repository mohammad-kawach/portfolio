import styles from "../styles/Portfolio.module.css";
import { useTranslation } from "react-i18next";
import PropTypes from "prop-types";
import useThemeStore from "../store/useThemeStore";
import monkeyOfficeDashboard from "../assets/img/portfolio/monkey-office-dashboard.png";
import monkeyOfficeProjects from "../assets/img/portfolio/monkey-office-projects.png";
import monkeyOfficeSales from "../assets/img/portfolio/monkey-office-sales.png";
import monkeyReisekosten from "../assets/img/portfolio/monkey-reisekosten.png";

const Projects = ({ display = "" }) => {
  const { t } = useTranslation();
  const { theme } = useThemeStore();

  const projects = [
    {
      title: t("powerIndexLearning.title"),
      description: t("powerIndexLearning.description"),
      technologies: ["Python", "NumPy", "Pandas", "Matplotlib", "ML"],
      metric: t("powerIndexLearning.metric"),
      visual: "ml",
      link: "https://github.com/mohammad-kawach/power-index-learning",
      linkLabel: t("ViewCode"),
    },
    {
      title: t("projectMonkeyOffice.title"),
      description: t("projectMonkeyOffice.description"),
      technologies: ["Accounting", "E-invoice", "DATEV", "Product UX"],
      metric: t("projectMonkeyOffice.metric"),
      images: [monkeyOfficeSales, monkeyOfficeDashboard, monkeyOfficeProjects],
      link: "https://www.monkey-office.de/products/monkeyoffice/index.php",
      linkLabel: t("ViewProject"),
      alt: t("PROSALDO_MONKEY_OFFICE_IMAGE_ALT"),
    },
    {
      title: t("projectMonkeyReisekosten.title"),
      description: t("projectMonkeyReisekosten.description"),
      technologies: ["Travel expenses", "Mileage logs", "Reports", "Exports"],
      metric: t("projectMonkeyReisekosten.metric"),
      images: [monkeyReisekosten],
      link: "https://www.monkey-office.de/products/monkeyreisekosten/index.php",
      linkLabel: t("ViewProject"),
      alt: t("PROSALDO_MONKEY_REISEKOSTEN_IMAGE_ALT"),
    },
  ];

  return (
    <section className={`${display} ${styles["resume-section"]}`} id="projects">
      <div className={styles["resume-section-content"]}>
        <h2 className={`${theme === "dark" ? styles["dark-theme-heading"] : ""} ${styles["mb-5"]}`}>
          {t("Projects")}
        </h2>
        <p className={styles["section-intro"]}>{t("ProjectsIntro")}</p>
        <div className={styles.row}>
          {projects.map((project, index) => (
            <div key={project.title} className={`${styles["col-lg-4"]} ${styles["col-md-6"]} ${styles["mb-4"]}`}>
              <div
                className={`${styles.card} ${styles["project-card"]} ${styles["h-100"]} ${theme === "dark" ? styles["project-card-dark"] : ""}`}
              >
                {project.visual === "ml" ? (
                  <div className={styles["project-ml-visual"]} aria-hidden="true">
                    <div className={styles["project-ml-node"]}>q</div>
                    <div className={`${styles["project-ml-bar"]} ${styles["project-ml-bar-one"]}`}></div>
                    <div className={`${styles["project-ml-bar"]} ${styles["project-ml-bar-two"]}`}></div>
                    <div className={`${styles["project-ml-bar"]} ${styles["project-ml-bar-three"]}`}></div>
                    <div className={styles["project-ml-output"]}>{project.metric}</div>
                  </div>
                ) : (
                  <div className={styles["project-image-strip"]}>
                    {project.images.map((image) => (
                      <img
                        src={image}
                        alt={project.alt}
                        loading={index === 0 ? "eager" : "lazy"}
                        key={image}
                      />
                    ))}
                  </div>
                )}
                <div className={styles["card-body"]}>
                  <div className={styles["project-card-meta"]}>{project.metric}</div>
                  <h5 className={styles["card-title"]}>{project.title}</h5>
                  <p className={styles["card-text"]}>{project.description}</p>
                  <div className={"technologies" + " " + styles["mb-3"]}>
                    {project.technologies.map((tech, i) => (
                      <span key={i} className={`${styles.badge} ${styles["bg-primary"]} ${styles["me-2"]}`}>
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className={`${styles["d-flex"]} ${styles["justify-content-end"]}`}>
                    <a
                      href={project.link}
                      className={`${styles.btn} ${styles["btn-secondary"]} ${styles["project-link-button"]}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {project.linkLabel}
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
