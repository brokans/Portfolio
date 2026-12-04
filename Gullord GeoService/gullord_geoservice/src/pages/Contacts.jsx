import React from "react";
import { useTranslation } from "react-i18next";
import Footer from "../components/Footer";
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
          <p>
            <strong>{t("contacts.email").toUpperCase()}:</strong>
          </p>
          <p>
            <a href="mailto:sinuemail@gmail.com">sinuemail@gmail.com</a>
          </p>
          <p>
            <strong>{t("contacts.address").toUpperCase()}:</strong>
          </p>
          <p>1234 Street Name, City, Country</p>
          <p>
            <strong>{t("contacts.phone").toUpperCase()}:</strong>
          </p>
          <p>+372 5555 5555</p>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Contacts;
