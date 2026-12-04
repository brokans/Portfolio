import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Footer from "../components/Footer";
import "../styles/HomePage.css";

function HomePage() {
  const { t } = useTranslation();

  return (
    <div className="homepage_container">
      <section className="main-img-container home-hero">
        <img
          className="main-img"
          src="/images/IMG-2486.jpg"
          alt=""
        />
        <div className="home-hero-content">
          <h1>{t("home.title")}</h1>
          <p>{t("home.heroIntro")}</p>
          <Link className="home-hero-cta" to="/services">
            {t("home.cta")}
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
      <div className="home_main">
        <h2>{t("home.introTitle")}</h2>
        <div className="home_main_content">
          <div className="home_main_img_container">
            <img
              className="home_main_img"
              src="https://field.group/app/uploads/2023/06/Field-reference-network_bueno.jpg"
              alt=""
            />
          </div>
          <div className="home_main_txt">
            <p>{t("home.intro")}</p>
          </div>
        </div>
        <h2>{t("home.servicesTitle")}</h2>
        <div className="services_container_home">
          <div className="services_txt_home">
            <div className="service_home">
              <Link className="link_home" to="/services?topic=land-surveying">
                <img className="home_icon" src="/mapping.png" alt="" />
                <h3>{t("home.serviceLinks.surveying")}</h3>
              </Link>
            </div>
            <div className="service_home">
              <Link
                className="link_home"
                to="/services?topic=landscape-planning"
              >
                <img className="home_icon" src="/planing.png" alt="" />
                <h3>{t("home.serviceLinks.planning")}</h3>
              </Link>
            </div>
            <div className="service_home">
              <Link className="link_home" to={"/services?topic=digitalization"}>
                <img className="home_icon" src="/settings.png" alt="" />
                <h3>{t("home.serviceLinks.digitalization")}</h3>
              </Link>
            </div>
            <div className="service_home">
              <Link className="link_home" to={"/services?topic=garden-design"}>
                <img className="home_icon" src="/landscape.png" alt="" />
                <h3>{t("home.serviceLinks.landscaping")}</h3>
              </Link>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default HomePage;
