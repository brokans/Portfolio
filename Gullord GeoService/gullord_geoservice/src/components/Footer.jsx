import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import ArrowUpRight from "./ArrowUpRight";
import contactDetails from "../contactDetails";
import "../styles/Footer.css";

function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="site-footer">
      <section className="footer-main" aria-labelledby="footer-title">
        <div className="footer-main-layout">
          <div className="footer-cta">
            <p className="footer-eyebrow">{t("home.contactEyebrow")}</p>
            <h2 id="footer-title">{t("home.contactTitle")}</h2>
            <p className="footer-intro">{t("home.contactIntro")}</p>
            <Link className="footer-cta-button" to="/contacts">
              {t("home.contactCta")}
              <ArrowUpRight />
            </Link>
          </div>

          <address className="footer-contact-info">
            <div className="footer-contact-group">
              <p className="footer-label">{t("contacts.phone")}</p>
              {contactDetails.people.map(({ name, phone, phoneLink }) => (
                <p className="footer-contact-person" key={name}>
                  <span>{name}</span>
                  <a href={phoneLink}>{phone}</a>
                </p>
              ))}
            </div>
            {contactDetails.emailAddress && (
              <div className="footer-contact-group">
                <p className="footer-label">{t("contacts.email")}</p>
                <a href={`mailto:${contactDetails.emailAddress}`}>
                  {contactDetails.emailAddress}
                </a>
              </div>
            )}
            <div className="footer-contact-group">
              <p className="footer-label">{t("contacts.address")}</p>
              <a
                href={contactDetails.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {contactDetails.address.map((line) => (
                  <span className="footer-address-line" key={line}>
                    {line}
                  </span>
                ))}
              </a>
            </div>
          </address>
        </div>
      </section>

      <div className="footer-bottom">
        <p>
          {t("footer.copyright", {
            year: new Date().getFullYear(),
            companyName: contactDetails.companyName,
          })}
        </p>
        <p>
          {t("contacts.registrationNumber")}:{" "}
          {contactDetails.registrationNumber}
        </p>
      </div>
    </footer>
  );
}

export default Footer;
