import styles from "../styles/Portfolio.module.css";
import PropTypes from "prop-types";

const MySkills = (props) => {
  return (
    <div className={styles["mb-3"]}>
      <div className={`${styles.subheading} ${styles["mb-3"]}`}>{props.skillsHeading}</div>
      <ul className={"fa-ul" + " " + `${styles["mb-0"]} ${styles["skills-grid"]}`}>
        {props.skills.map((skill, key) => {
          return (
            <li key={key} className={styles["grid-item"]}>
              <span className="fa-li">
                <i className={"fas" + " " + "fa-check"} aria-hidden="true"></i>
              </span>
              {skill}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

MySkills.propTypes = {
  skills: PropTypes.arrayOf(PropTypes.string).isRequired,
  skillsHeading: PropTypes.string.isRequired,
};

export default MySkills;
