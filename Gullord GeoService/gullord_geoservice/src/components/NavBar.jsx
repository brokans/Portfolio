import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "./NavBar.css";

function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const { t, i18n } = useTranslation();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div>
      <div className="nav-bar">
        <div>
          <Link className="logo-a" to="/" onClick={() => setIsOpen(false)}>
            <img className="logo" src="/logo.png" alt="" />
          </Link>
        </div>
        <div className="nav-buttons">
          <button
            className="burger-menu"
            type="button"
            onClick={toggleMenu}
            aria-label={t(isOpen ? "nav.closeMenu" : "nav.openMenu")}
            aria-expanded={isOpen}
          >
            <div className={`burger-bar ${isOpen ? "open" : ""}`}></div>
            <div className={`burger-bar ${isOpen ? "open" : ""}`}></div>
            <div className={`burger-bar ${isOpen ? "open" : ""}`}></div>
          </button>
          <div className={`menu-items ${isOpen ? "open" : ""}`}>
            <Link
              className="ahref"
              to="/services"
              onClick={() => setIsOpen(false)}
            >
              <p className="nav-button">{t("nav.services")}</p>
            </Link>
            <Link
              className="ahref"
              to="/projects"
              onClick={() => setIsOpen(false)}
            >
              <p className="nav-button">{t("nav.projects")}</p>
            </Link>
            <Link
              className="ahref"
              to="/contacts"
              onClick={() => setIsOpen(false)}
            >
              <p className="nav-button">{t("nav.contacts")}</p>
            </Link>
            <Link
              className="ahref"
              to="/about"
              onClick={() => setIsOpen(false)}
            >
              <p className="nav-button">{t("nav.about")}</p>
            </Link>
            <div className="language-switcher">
              <select
                className="language-select"
                value={i18n.resolvedLanguage}
                onChange={(event) => i18n.changeLanguage(event.target.value)}
                aria-label={t("nav.chooseLanguage")}
              >
                <option value="nb">Norsk</option>
                <option value="en">English</option>
                <option value="sv">Svenska</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NavBar;
