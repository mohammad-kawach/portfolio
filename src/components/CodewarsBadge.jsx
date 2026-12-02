import styles from "../styles/Portfolio.module.css";
const CodewarsBadge = () => {
  return (
    <a
      className={`${styles["codewars-badge-link"]} ${styles["mb-5"]}`}
      href="https://www.codewars.com/users/mohammad-kawash/"
      target="_blank"
      rel="noreferrer"
    >
      <img
        className={styles["codewars-badge"]}
        src="https://www.codewars.com/users/mohammad-kawash/badges/large"
        alt="CodeWars Badges"
      />
    </a>
  );
};

export default CodewarsBadge;
