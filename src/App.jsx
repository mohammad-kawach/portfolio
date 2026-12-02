import styles from "./styles/Portfolio.module.css";
import About from "./components/About";
import Navigation from "./components/Navigation";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Interests from "./components/Interests";
import Contact from "./components/Contact";
import Certificates from "./components/Certificates";
import useThemeStore from "./store/useThemeStore";
import { useEffect } from "react";
import Education from "./components/Education";
import useLanguageStore from "./store/useLanguageStore";
import { Language } from "./components/Language";
import Awards from "./components/Awards";
import i18n from "i18next";
import Projects from "./components/Projects";

function App() {
  const { theme } = useThemeStore();
  const { language, toggleLanguage } = useLanguageStore();

  useEffect(() => {
    document.body.classList.toggle(styles["dark-theme"], theme === "dark");
  }, [theme]);

  useEffect(() => {
    const storedLanguage = localStorage.getItem("language") || "en";
    toggleLanguage(storedLanguage);
    i18n.changeLanguage(storedLanguage);
  }, [toggleLanguage]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  }, [language]);

  return (
    <>
      <Navigation />
      <main
        className={`${theme === "dark" ? styles["dark-theme"] : ""} ${styles["container-fluid"]} ${styles["p-0"]}`}
      >
        <div className={styles["page-shell"]}>
          <About />
          <hr className={styles["m-0"]} />
          <Experience />
          <hr className={styles["m-0"]} />
          <Projects />
          <hr className={styles["m-0"]} />
          <Certificates display={styles["d-none"]} />
          <hr className={`${styles["m-0"]} ${styles["d-none"]}`} />
          <Education />
          <hr className={styles["m-0"]} />
          <Skills />
          <hr className={styles["m-0"]} />
          <Interests />
          <hr className={styles["m-0"]} />
          <Awards display={styles["d-none"]} />
          <hr className={`${styles["m-0"]} ${styles["d-none"]}`} />
          <Contact />
          <Language />
        </div>
      </main>
    </>
  );
}

export default App;
