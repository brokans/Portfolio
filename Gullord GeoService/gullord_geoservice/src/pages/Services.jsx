import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Slider from "react-slick";
import Footer from "../components/Footer";
import "../styles/Services.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const serviceItems = [
  {
    id: "landscaping",
    topic: "garden-design",
    images: [
      "/images/1b180091-fc4a-4214-8e42-b9045d563cd9.jpg",
      "/images/2e6fbfc6-0cc1-424c-87c2-26f670b8c388.jpg",
      "/images/641b8853-d902-47f8-ad57-e8b18795b8d7.jpg",
      "/images/ec1101e4-9829-4382-8ff8-883e4d20e8a0.jpg",
      "/images/89927085-8252-4b37-88e9-112911487726.jpg",
    ],
  },
  {
    id: "surveying",
    topic: "land-surveying",
    image: "/images/Maam-tmine-main.jpg",
  },
  {
    id: "planning",
    topic: "landscape-planning",
    image: "/images/IMG-0328.jpg",
  },
  {
    id: "digitalization",
    topic: "digitalization",
    image: "/images/IMG-0329.jpg",
  },
  { id: "sitePlans", topic: "terrain-section" },
  { id: "wastewater", topic: "sewage-systems" },
];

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
        <img className="main-img" src="/images/Norway_lake.jpg" alt="" />
      </div>
      <div className="intro-text">
        <h1>{t("services.title")}</h1>
      </div>
      <hr />
      <div className="services">
        {serviceItems.map((service) => {
          const paragraphs = t(
            `services.items.${service.id}.paragraphs`,
            { returnObjects: true },
          );

          return (
            <React.Fragment key={service.id}>
            <div
              className={`service${
                service.image || service.images ? "" : " service-text-only"
              }`}
              id={service.topic}
            >
              {service.images ? (
                <div className="service-img service-carousel">
                  <Slider {...carouselSettings}>
                    {service.images.map((image, index) => (
                      <div key={image}>
                        <img
                          src={image}
                          alt={t(`services.items.${service.id}.imageAlt`, {
                            number: index + 1,
                          })}
                        />
                      </div>
                    ))}
                  </Slider>
                </div>
              ) : service.image ? (
                <div className="service-img">
                  <img
                    src={service.image}
                    alt={t(`services.items.${service.id}.title`)}
                  />
                </div>
              ) : null}
              <div className="service-txt">
                <h2>{t(`services.items.${service.id}.title`)}</h2>
                {paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
            <hr />
            </React.Fragment>
          );
        })}
      </div>
      <Footer />
    </div>
  );
}

export default Services;
