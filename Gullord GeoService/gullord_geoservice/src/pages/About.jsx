import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Footer from "../components/Footer";
import "../styles/About.css";

function About() {
  const { t } = useTranslation();
  const principles = t("about.principles", { returnObjects: true });

  return (
    <div className="about_container">
      <figure className="about-hero">
        <img
          src="/images/Norway_work.jpg"
          alt={t("about.heroAlt")}
          className="about-hero-image"
        />
        <figcaption className="about-shell">{t("about.heroCaption")}</figcaption>
      </figure>

      <section className="about-approach" aria-labelledby="about-title">
        <div className="about-shell about-approach-layout">
          <div>
            <p className="about-eyebrow">{t("about.approachEyebrow")}</p>
            <h1 id="about-title">{t("about.approachTitle")}</h1>
          </div>
          <div className="about-approach-copy">
            <h2>{t("about.approachHeading")}</h2>
            {t("about.approachParagraphs", { returnObjects: true }).map(
              (paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ),
            )}
            <Link className="about-services-link" to="/services">
              {t("home.cta")}
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      <section
        className="about-principles"
        aria-labelledby="about-principles-title"
      >
        <div className="about-shell about-principles-layout">
          <figure className="about-principles-image">
            <img
              src="/images/Maam-tmine-main.jpg"
              alt={t("about.principlesImageAlt")}
            />
            <figcaption>{t("about.principlesImageCaption")}</figcaption>
          </figure>
          <div className="about-principles-copy">
            <p className="about-eyebrow">{t("about.principlesEyebrow")}</p>
            <h2 id="about-principles-title">
              {t("about.principlesTitle")}
            </h2>
            <ol>
              {principles.map(({ title, description }) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="about-projects" aria-labelledby="about-projects-title">
        <div className="about-shell">
          <div className="about-projects-heading">
            <div>
              <p className="about-eyebrow">{t("about.projectsEyebrow")}</p>
              <h2 id="about-projects-title">{t("about.projectsTitle")}</h2>
            </div>
            <p>{t("about.projectsIntro")}</p>
          </div>
          <div className="about-project-gallery">
            <figure>
              <img
                src="/images/1b180091-fc4a-4214-8e42-b9045d563cd9.jpg"
                alt={t("about.landscapeImageAlt")}
              />
              <figcaption>{t("about.landscapeImageCaption")}</figcaption>
            </figure>
            <figure>
              <img
                src="/images/641b8853-d902-47f8-ad57-e8b18795b8d7.jpg"
                alt={t("about.finishedImageAlt")}
              />
              <figcaption>{t("about.finishedImageCaption")}</figcaption>
            </figure>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

export default About;
