import { useState } from "react";
import personal from "../assets/img/profile-pic.png";
import ThemeToggler from "./ThemeToggler";
import { useTranslation } from "react-i18next";

const Navigation = () => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { href: "#about", label: t("About") },
    { href: "#experience", label: t("Experience") },
    { href: "#projects", label: t("Projects") },
    { href: "#education", label: t("Education") },
    { href: "#skills", label: t("Skills") },
    { href: "#interests", label: t("Interests") },
    { href: "#contact", label: t("Contact_Me") },
  ];

  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark bg-primary fixed-top"
      id="sideNav"
    >
      <a className="navbar-brand js-scroll-trigger" href="#page-top">
        <span className="d-block d-lg-none">Mohammad Kawash</span>
        <span className="d-none d-lg-block">
          <img
            className="img-fluid img-profile rounded-circle mx-auto mb-2"
            src={personal}
            alt={t("profilePhotoAlt")}
          />
        </span>
      </a>
      <button
        className="navbar-toggler"
        type="button"
        aria-controls="navbarResponsive"
        aria-expanded={isOpen}
        aria-label={t("ToggleNavigation")}
        onClick={() => setIsOpen((current) => !current)}
      >
        <span className="navbar-toggler-icon"></span>
      </button>
      <div
        className={`collapse navbar-collapse ${isOpen ? "show" : ""}`}
        id="navbarResponsive"
      >
        <ul className="navbar-nav">
          {navItems.map((item) => (
            <li className="nav-item" key={item.href}>
              <a
                className="nav-link js-scroll-trigger"
                href={item.href}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            </li>
          ))}
          <li className="nav-item nav-utility">
            <ThemeToggler />
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navigation;
