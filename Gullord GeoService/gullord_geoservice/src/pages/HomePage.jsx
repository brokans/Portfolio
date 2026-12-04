import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Footer from "../components/Footer";
import "../styles/HomePage.css";

const serviceCards = [
  { id: "surveying", topic: "land-surveying" },
  { id: "planning", topic: "landscape-planning" },
  { id: "landscaping", topic: "garden-design" },
];

function HomePage() {
  const { t } = useTranslation();
  const processSteps = t("home.process.steps", { returnObjects: true });

  return (
    <div className="homepage_container">
      <header className="home-hero">
        <img className="home-hero-image" src="/images/Norway_construction.jpg" alt="" />
        <div className="home-shell home-hero-layout">
          <div className="home-hero-content">
            <p className="home-eyebrow">{t("home.eyebrow")}</p>
            <h1>{t("home.title")}</h1>
            <p className="home-hero-intro">{t("home.heroIntro")}</p>
            <div className="home-hero-actions">
              <Link className="home-button home-button-primary" to="/contacts">
                {t("home.contactCta")}
              </Link>
              <Link className="home-button home-button-secondary" to="/services">
                {t("home.cta")}
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section className="home-services" aria-labelledby="home-services-title">
          <div className="home-shell">
            <div className="home-section-heading">
              <p className="home-eyebrow">{t("home.servicesEyebrow")}</p>
              <h2 id="home-services-title">{t("home.servicesTitle")}</h2>
              <p>{t("home.servicesIntro")}</p>
            </div>
            <div className="home-service-grid">
              {serviceCards.map(({ id, topic }, index) => {
                const points = t(`home.serviceDetails.${id}`, {
                  returnObjects: true,
                });

                return (
                  <Link
                    className="home-service-card"
                    key={id}
                    to={`/services?topic=${topic}`}
                  >
                    <span className="home-card-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3>{t(`home.serviceLinks.${id}`)}</h3>
                    <p>{t(`home.serviceDescriptions.${id}`)}</p>
                    <ul>
                      {points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        <section className="home-process" aria-labelledby="home-process-title">
          <div className="home-shell">
            <div className="home-section-heading">
              <p className="home-eyebrow">{t("home.process.eyebrow")}</p>
              <h2 id="home-process-title">{t("home.process.title")}</h2>
            </div>
            <ol className="home-process-list">
              {processSteps.map(({ title, description }, index) => (
                <li className="home-process-step" key={title}>
                  <span className="home-step-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="home-about" aria-labelledby="home-about-title">
          <div className="home-shell home-about-layout">
            <div>
              <p className="home-eyebrow">{t("home.aboutEyebrow")}</p>
              <h2 id="home-about-title">{t("home.introTitle")}</h2>
            </div>
            <p className="home-about-copy">{t("home.intro")}</p>
          </div>
        </section>

        <section className="home-contact" aria-labelledby="home-contact-title">
          <div className="home-shell home-contact-layout">
            <div>
              <p className="home-eyebrow">{t("home.contactEyebrow")}</p>
              <h2 id="home-contact-title">{t("home.contactTitle")}</h2>
              <p>{t("home.contactIntro")}</p>
            </div>
            <Link className="home-button home-button-contact" to="/contacts">
              {t("home.contactCta")}
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default HomePage;
