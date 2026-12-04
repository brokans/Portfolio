import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import contactDetails from "../contactDetails";
import "../styles/Footer.css";

function Footer() {
  const { t } = useTranslation();

  return (
    <div>
      <footer
        className="text-center text-lg-start bg-light pt-1"
        data-bs-theme="light"
      >
        <section>
          <div className="container text-center text-md-start mt-5">
            <div className="row mt-3">
              <div className="col-md-3 col-lg-3 col-xl-3 mx-auto mb-4 footer-brand">
                <Link to="/">
                  <img
                    className="footer-logo"
                    src="/images/gullord-geoservice-logo.png"
                    alt="Gullord GeoService"
                  />
                </Link>
              </div>
              <div className="col-md-2 col-lg-2 col-xl-2 mx-auto mb-4">
                <h6 className="text-uppercase fw-bold mb-4">
                  {t("footer.contactsTitle")}
                </h6>
                <p>
                  <a
                    href="https://www.linkedin.com/in/mario-brokans-904461175/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-reset"
                  >
                    LinkedIn
                  </a>
                </p>
                <p>
                  <a
                    href="https://github.com/brokans?tab=repositories"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-reset"
                  >
                    GitHub
                  </a>
                </p>
              </div>

              <div className="col-md-3 col-lg-2 col-xl-2 mx-auto mb-4">
                <h6 className="text-uppercase fw-bold mb-4">
                  {t("footer.serviceLinksTitle")}
                </h6>
                <p>
                  <a
                    href="https://development.ee/javascript-react-nullist-front-end-spetsialistiks-intensiivope/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-reset"
                  >
                    Aurora Development
                  </a>
                </p>
                <p>
                  <a
                    href="https://www.coursera.org/specializations/python-3-programming#courses"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-reset"
                  >
                    Coursera
                  </a>
                </p>
                <p>
                  <a
                    href="https://www.udemy.com/course/modern-interior-blender/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-reset"
                  >
                    Udemy
                  </a>
                </p>
              </div>

              <div className="col-md-4 col-lg-3 col-xl-3 mx-auto mb-md-0 mb-4 footer-contact-info">
                <h6 className="text-uppercase fw-bold mb-4">
                  {t("footer.contactTitle")}
                </h6>
                <p>{contactDetails.companyName}</p>
                <p>
                  <strong>{t("contacts.address")}:</strong>
                  <br />
                  <a
                    href={contactDetails.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-reset"
                  >
                    {contactDetails.address.map((line, index) => (
                      <React.Fragment key={line}>
                        {index > 0 && <br />}
                        {line}
                      </React.Fragment>
                    ))}
                  </a>
                </p>
                <p>
                  <strong>{t("contacts.registrationNumber")}:</strong>{" "}
                  {contactDetails.registrationNumber}
                </p>
                {contactDetails.people.map(({ name, phone, phoneLink }) => (
                  <p key={name}>
                    {name}: <a className="text-reset" href={phoneLink}>{phone}</a>
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>

        <div className="text-center p-4">
          {t("footer.copyright", { year: new Date().getFullYear() })} <br />
          {t("footer.trademarks")}
        </div>
      </footer>
    </div>
  );
}

export default Footer;
