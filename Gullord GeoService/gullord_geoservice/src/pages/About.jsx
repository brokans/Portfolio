import React from "react";
import { useTranslation } from "react-i18next";
import Footer from "../components/Footer";
import "../styles/About.css";
function About() {
  const { t } = useTranslation();
  const paragraphs = t("about.paragraphs", { returnObjects: true });

  return (
    <div className="about_container">
      <div className="main-img-container compact-hero">
        <img
          className="main-img"
          src="/images/Norway_work.jpg"
          alt=""
        />
      </div>
      <div className="about">
        <h1>{t("about.title")}</h1>
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <div className="about_img_container">
        <img className="about_img" src="./töömees.jpg" alt="" />
        <img className="about_img" src="/images/IMG-0553.jpg" alt="" />
        <img className="about_img" src="/images/IMG-0555.jpg" alt="" />
        <img className="about_img" src="/images/IMG-0552.jpg" alt="" />
        <img className="about_img" src="/images/IMG-0556.jpg" alt="" />
      </div>
      <Footer />
    </div>
  );
}

export default About;
