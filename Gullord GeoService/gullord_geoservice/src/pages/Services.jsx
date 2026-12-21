import React, { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Slider from "react-slick";
import Footer from "../components/Footer";
import serviceItems from "../data/serviceItems";
import "../styles/Services.css";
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

function Services() {
  const location = useLocation();
  const { t } = useTranslation();
  const queryParams = new URLSearchParams(location.search);
  const topic = queryParams.get("topic");
  const carouselSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    prevArrow: <SliderArrow label={t("services.previousImage")} />,
    nextArrow: <SliderArrow label={t("services.nextImage")} />,
  };

  useEffect(() => {
    if (topic) {
      const element = document.getElementById(topic);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [topic]);

  return (
    <div className="services_container">
      <div className="main-img-container compact-hero">
        <img
          className="main-img"
          src="/images/Norway_lake-hero.jpg"
          alt=""
          width="1920"
          height="1440"
          loading="eager"
          fetchpriority="high"
          decoding="async"
        />
      </div>
      <div className="intro-text">
        <h1>{t("services.title")}</h1>
      </div>
      <div className="services">
        {serviceItems.map((service, index) => {
          const content = t(`services.items.${service.id}`, {
            returnObjects: true,
          });

          return (
            <section
              className="service"
              key={service.id}
              id={service.topic}
              aria-labelledby={`service-title-${service.id}`}
            >
              <div className="service-layout">
                <div className="service-intro">
                  <p className="service-kicker">
                    {String(index + 1).padStart(2, "0")} / {content.category}
                  </p>
                  <h2 id={`service-title-${service.id}`}>{content.title}</h2>
                  <p className="service-description">{content.intro}</p>
                  {service.images ? (
                    <div className="service-media service-carousel">
                      <Slider {...carouselSettings}>
                        {service.images.map((image, imageIndex) => (
                          <div key={image}>
                            <img
                              src={image}
                              loading="lazy"
                              decoding="async"
                              alt={t(`services.items.${service.id}.imageAlt`, {
                                number: imageIndex + 1,
                              })}
                            />
                          </div>
                        ))}
                      </Slider>
                    </div>
                  ) : service.image ? (
                    <div className="service-media">
                      <img
                        src={service.image}
                        alt={content.title}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  ) : (
                    <div
                      className="service-media service-media-placeholder"
                      role="img"
                      aria-label={`${String(index + 1).padStart(2, "0")} / ${t(
                        "services.imageLabel",
                      )}`}
                    >
                      <span className="service-media-placeholder-label">
                        {String(index + 1).padStart(2, "0")} /{" "}
                        {t("services.imageLabel")}
                      </span>
                    </div>
                  )}
                  <div className="service-when">
                    <p className="service-label">
                      {t("services.whenToContact")}
                    </p>
                    <p>{content.whenToContact}</p>
                  </div>
                  <Link className="service-contact-link" to="/contacts">
                    {t("nav.requestQuote")}
                  </Link>
                </div>
                <div className="service-details">
                  <p className="service-label">{t("services.whatWeDo")}</p>
                  <ol className="service-task-list">
                    {content.tasks.map(({ title, description }, taskIndex) => (
                      <li key={title}>
                        <span className="service-task-number">
                          {String(taskIndex + 1).padStart(2, "0")}
                        </span>
                        <div>
                          <h3>{title}</h3>
                          <p>{description}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                  <div className="service-outcome">
                    <p className="service-label">{t("services.outcome")}</p>
                    <p>{content.result}</p>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>
      <Footer />
    </div>
  );
}

export default Services;
