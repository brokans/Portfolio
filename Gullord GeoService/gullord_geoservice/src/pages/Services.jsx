import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Footer from "../components/Footer";
import "../styles/Services.css";

const serviceItems = [
  {
    id: "landscaping",
    topic: "garden-design",
    image: "/images/89927085-8252-4b37-88e9-112911487726.jpg",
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

function Services() {
  const location = useLocation();
  const { t } = useTranslation();
  const queryParams = new URLSearchParams(location.search);
  const topic = queryParams.get("topic");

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
      <div className="main-img-container">
        <img className="main-img" src="/images/Norra_road.png" alt="" />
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
              className={`service${service.image ? "" : " service-text-only"}`}
              id={service.topic}
            >
              {service.image && (
                <div className="service-img">
                  <img
                    src={service.image}
                    alt={t(`services.items.${service.id}.title`)}
                  />
                </div>
              )}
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
