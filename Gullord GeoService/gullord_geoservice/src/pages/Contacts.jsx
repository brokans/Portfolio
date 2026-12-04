import React from "react";
import { useTranslation } from "react-i18next";
import Footer from "../components/Footer";
import contactDetails from "../contactDetails";
import "../styles/Contacts.css";

function Contacts() {
  const { t } = useTranslation();

  return (
    <div className="contacts_container">
      <div className="main-img-container">
        <img
          className="main-img"
          src="/images/IMG-2347.jpg"
          alt=""
        />
      </div>
      <div className="contacts">
        <h1>{t("contacts.title")}</h1>
        <div className="contact-info">
          <h2>{contactDetails.companyName}</h2>
          <p>
            <strong>{t("contacts.address").toUpperCase()}:</strong>
            <br />
            <a
              href={contactDetails.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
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
            <strong>{t("contacts.registrationNumber").toUpperCase()}:</strong>{" "}
            {contactDetails.registrationNumber}
          </p>
          <div>
            <strong>{t("contacts.phone").toUpperCase()}:</strong>
            {contactDetails.people.map(({ name, phone, phoneLink }) => (
              <p key={name}>
                {name}: <a href={phoneLink}>{phone}</a>
              </p>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Contacts;
