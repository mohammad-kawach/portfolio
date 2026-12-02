import styles from "../styles/Portfolio.module.css";
import typescript from "../assets/icons/typescript.svg";
import bootstrap from "../assets/icons/bootstrap.png";
import cpp from "../assets/icons/c++.png";
import tailwind from "../assets/icons/tailwind-css.png";
import redux from "../assets/icons/redux.png";
import linux from "../assets/icons/linux.png";
import mui from "../assets/icons/material-ui.svg";
import mysql from "../assets/icons/mysql.png";
import nextjs from "../assets/icons/next-js.svg";
import { useTranslation } from "react-i18next";

const Tools = () => {
  const { t } = useTranslation();

  const tools = [
    { label: "HTML5", iconClass: "fab fa-html5" },
    { label: "CSS3", iconClass: "fab fa-css3-alt" },
    { label: "JavaScript", iconClass: "fab fa-js-square" },
    { label: "TypeScript", image: typescript },
    { label: "React", iconClass: "fab fa-react" },
    { label: "Next.js", image: nextjs, imageClass: styles["nextjs-icon"] },
    { label: "Redux", image: redux },
    { label: "Material UI", image: mui, itemClass: styles["tool-icon"] },
    { label: "Node.js", iconClass: "fab fa-node-js" },
    { label: "Bootstrap", image: bootstrap },
    { label: "Tailwind CSS", image: tailwind },
    { label: "Sass", iconClass: "fab fa-sass" },
    { label: "Less", iconClass: "fab fa-less" },
    { label: "WordPress", iconClass: "fab fa-wordpress" },
    { label: "npm", iconClass: "fab fa-npm" },
    { label: "Java", iconClass: "fab fa-java" },
    { label: "Databases", iconClass: "fas fa-database" },
    { label: "PHP", iconClass: "fab fa-php" },
    { label: "GitHub", iconClass: "fab fa-github" },
    { label: "Git", iconClass: "fab fa-git" },
    { label: "Python", iconClass: "fab fa-python" },
    { label: "C++", image: cpp },
    { label: "Linux", image: linux },
    { label: "MySQL", image: mysql },
  ];

  return (
    <>
      <div className={`${styles.subheading} ${styles["mb-3"]}`}>{t("ProgrammingLanguages&Tools")}</div>
      <ul className={`${styles["list-inline"]} ${styles["dev-icons"]} ${styles["grid-icons"]}`}>
        {tools.map((tool) => (
          <li
            className={`${styles["list-inline-item"]} ${styles["inline-flex"]} ${tool.itemClass || ""}`}
            key={tool.label}
            title={tool.label}
            aria-label={tool.label}
          >
            {tool.image ? (
              <img
                className={tool.imageClass || ""}
                src={tool.image}
                alt={tool.label}
              />
            ) : (
              <i className={tool.iconClass} aria-hidden="true"></i>
            )}
          </li>
        ))}
      </ul>
    </>
  );
};

export default Tools;
