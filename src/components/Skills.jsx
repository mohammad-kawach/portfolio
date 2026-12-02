import styles from "../styles/Portfolio.module.css";
import useThemeStore from "../store/useThemeStore";
import MySkills from "./MySkills";
import Tools from "./Tools";
import { SKILLS, WORKFLOW } from "../utils/constants";
import { useTranslation } from "react-i18next";

const Skills = () => {
  const { theme } = useThemeStore();
  const { t } = useTranslation();

  return (
    <section className={styles["resume-section"]} id="skills">
      <div className={styles["resume-section-content"]}>
        <h2 className={`${theme === "dark" ? styles["dark-theme-heading"] : ""} ${styles["mb-5"]}`}>
          {t("Skills")}
        </h2>
        {Object.entries(SKILLS).map(([key, skills]) => (
          <MySkills
            key={key}
            skillsHeading={t(`${key.charAt(0) + key.slice(1).toLowerCase()}Skills`)}
            skills={skills}
          />
        ))}
        <Tools />
        <MySkills
          skillsHeading={t("Workflow")}
          skills={WORKFLOW.map((workflow) => t(workflow))}
        />
      </div>
    </section>
  );
};

export default Skills;
