import styles from "../styles/Portfolio.module.css";
import PropTypes from "prop-types";

const Awards = (props) => {
  return (
    <section className={`${props.display} ${styles["resume-section"]}`} id="awards">
      <div className={styles["resume-section-content"]}>
        <h2 className={styles["mb-5"]}>Awards & Certifications</h2>
        <ul className={"fa-ul" + " " + styles["mb-0"]}>
          <li>
            <span className="fa-li">
              <i className={"fas" + " " + "fa-trophy" + " " + styles["text-warning"]}></i>
            </span>
            Google Analytics Certified Developer
          </li>
          <li>
            <span className="fa-li">
              <i className={"fas" + " " + "fa-trophy" + " " + styles["text-warning"]}></i>
            </span>
            Mobile Web Specialist - Google Certification
          </li>
          <li>
            <span className="fa-li">
              <i className={"fas" + " " + "fa-trophy" + " " + styles["text-warning"]}></i>
            </span>
            1<sup>st</sup>
            Place - University of Colorado Boulder - Emerging Tech Competition
            2009
          </li>
          <li>
            <span className="fa-li">
              <i className={"fas" + " " + "fa-trophy" + " " + styles["text-warning"]}></i>
            </span>
            1<sup>st</sup>
            Place - University of Colorado Boulder - Adobe Creative Jam 2008 (UI
            Design Category)
          </li>
          <li>
            <span className="fa-li">
              <i className={"fas" + " " + "fa-trophy" + " " + styles["text-warning"]}></i>
            </span>
            2<sup>nd</sup>
            Place - University of Colorado Boulder - Emerging Tech Competition
            2008
          </li>
          <li>
            <span className="fa-li">
              <i className={"fas" + " " + "fa-trophy" + " " + styles["text-warning"]}></i>
            </span>
            1<sup>st</sup>
            Place - James Buchanan High School - Hackathon 2006
          </li>
          <li>
            <span className="fa-li">
              <i className={"fas" + " " + "fa-trophy" + " " + styles["text-warning"]}></i>
            </span>
            3<sup>rd</sup>
            Place - James Buchanan High School - Hackathon 2005
          </li>
        </ul>
      </div>
    </section>
  );
};

Awards.propTypes = {
  display: PropTypes.string.isRequired,
};

export default Awards;
