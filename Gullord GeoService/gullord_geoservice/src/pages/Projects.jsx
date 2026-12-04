import React from "react";
import Slider from "react-slick";
import { useTranslation } from "react-i18next";
import Footer from "../components/Footer";
import "../styles/Projects.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function SliderArrow({ className, onClick, style, label }) {
  return (
    <button
      type="button"
      className={className}
      style={style}
      onClick={onClick}
      aria-label={label}
    />
  );
}

function Projects() {
  const { t } = useTranslation();

  const settings = {
    dots: true, // Kuvab punktid (navigation dots)
    infinite: true, // Lõputu kerimine
    speed: 500, // Animatsiooni kiirus
    slidesToShow: 1, // Kuvab ühe pildi korraga
    slidesToScroll: 1, // Kerib ühe pildi korraga
    autoplay: true, // Automaatne kerimine
    autoplaySpeed: 3000, // Automaatse kerimise kiirus (ms)
    prevArrow: <SliderArrow label={t("projects.previous")} />,
    nextArrow: <SliderArrow label={t("projects.next")} />,
  };
  return (
    <div className="projects_container">
      <div className="main-img-container">
        <img
          className="main-img"
          src="/images/IMG-2595.jpg"
          alt=""
        />
      </div>
      <div className="projects">
        <h1>{t("projects.title")}</h1>
        <Slider {...settings}>
          <div className="project">
            <img
              src="/images/1b180091-fc4a-4214-8e42-b9045d563cd9.jpg"
              alt={t("projects.imageAlt", { number: 1 })}
            />
          </div>
          <div className="project">
            <img
              src="/images/2e6fbfc6-0cc1-424c-87c2-26f670b8c388.jpg"
              alt={t("projects.imageAlt", { number: 2 })}
            />
          </div>
          <div className="project">
            <img
              src="/images/641b8853-d902-47f8-ad57-e8b18795b8d7.jpg"
              alt={t("projects.imageAlt", { number: 3 })}
            />
          </div>
          <div className="project">
            <img
              src="/images/ec1101e4-9829-4382-8ff8-883e4d20e8a0.jpg"
              alt={t("projects.imageAlt", { number: 4 })}
            />
          </div>
          <div className="project">
            <img
              src="/images/89927085-8252-4b37-88e9-112911487726.jpg"
              alt={t("projects.imageAlt", { number: 5 })}
            />
          </div>
        </Slider>
      </div>

      <Footer />
    </div>
  );
}

export default Projects;
