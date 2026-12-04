import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Footer from "../components/Footer";
import "../styles/Projects.css";

function Projects() {
  const { t } = useTranslation();
  return (
    <div className="projects_container">
      <div className="main-img-container compact-hero">
        <img
          className="main-img"
          src="/images/Norway_construction.jpg"
          alt=""
        />
      </div>
      <div className="projects">
        <h1>{t("projects.title")}</h1>
        <p>{t("projects.galleryIntro")}</p>
        <Link className="projects-service-link" to="/services?topic=garden-design">
          {t("projects.galleryLink")}
        </Link>
      </div>

      <Footer />
    </div>
  );
}

export default Projects;
