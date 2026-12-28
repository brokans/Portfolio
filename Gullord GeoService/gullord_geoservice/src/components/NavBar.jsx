import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "../styles/NavBar.css";

function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const { t, i18n } = useTranslation();
  const languages = [
    { code: "nb", label: "Norsk", flag: "/images/flags/norway.svg" },
    { code: "en", label: "English", flag: "/images/flags/united-kingdom.svg" },
    { code: "sv", label: "Svenska", flag: "/images/flags/sweden.svg" },
  ];
  const selectedLanguage =
    languages.find(({ code }) => code === i18n.resolvedLanguage) || languages[0];

  const toggleMenu = () => {
    setIsOpen(!isOpen);
    setIsLanguageOpen(false);
  };

  const closeMenu = () => {
    setIsOpen(false);
    setIsLanguageOpen(false);
  };

  return (
    <div className="nav-bar">
      <Link className="logo-a" to="/" onClick={closeMenu}>
        <img
          className="logo"
          src="/images/gullord-geoservice-logo.png"
          alt="Gullord GeoService"
        />
      </Link>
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
          <NavLink
            className={({ isActive }) =>
              `ahref${isActive ? " active" : ""}`
            }
            to="/services"
            onClick={closeMenu}
          >
            <p className="nav-button">{t("nav.services")}</p>
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              `ahref${isActive ? " active" : ""}`
            }
            to="/about"
            onClick={closeMenu}
          >
            <p className="nav-button">{t("nav.about")}</p>
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              `ahref nav-contact${isActive ? " active" : ""}`
            }
            to="/contacts"
            onClick={closeMenu}
          >
            <p className="nav-button">{t("nav.contacts")}</p>
          </NavLink>
          <div className="language-switcher">
            <button
              className="language-select"
              type="button"
              onClick={() => setIsLanguageOpen((isOpen) => !isOpen)}
              aria-expanded={isLanguageOpen}
              aria-label={`${t("nav.chooseLanguage")}: ${selectedLanguage.label}`}
              aria-controls="language-options"
              title={selectedLanguage.label}
            >
              <img
                className="language-flag"
                src={selectedLanguage.flag}
                alt=""
                aria-hidden="true"
              />
            </button>
            <div
              className="language-options"
              id="language-options"
              hidden={!isLanguageOpen}
            >
              {languages.map(({ code, label, flag }) => (
                <button
                  className="language-option"
                  type="button"
                  key={code}
                  onClick={() => {
                    i18n.changeLanguage(code);
                    setIsLanguageOpen(false);
                  }}
                  aria-pressed={i18n.resolvedLanguage === code}
                >
                  <img
                    className="language-flag"
                    src={flag}
                    alt=""
                    aria-hidden="true"
                  />
                  <span>{label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NavBar;
