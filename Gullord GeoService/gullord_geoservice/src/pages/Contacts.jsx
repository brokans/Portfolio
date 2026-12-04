import React from "react";
import { useTranslation } from "react-i18next";
import Footer from "../components/Footer";
import contactDetails from "../contactDetails";
import "../styles/Contacts.css";

function Contacts() {
  const { t } = useTranslation();
  const [emailStatus, setEmailStatus] = React.useState("");

  const handleEmailSubmit = (event) => {
    event.preventDefault();

    if (!contactDetails.emailAddress) {
      setEmailStatus(t("contacts.emailNotConfigured"));
      return;
    }

    const formData = new FormData(event.currentTarget);
    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");
    const subject = encodeURIComponent(`${t("contacts.emailSubject")} - ${name}`);
    const body = encodeURIComponent(
      `${t("contacts.name")}: ${name}\n${t("contacts.email")}: ${email}\n\n${message}`,
    );

    window.location.href = `mailto:${contactDetails.emailAddress}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="contacts_container">
      <div className="main-img-container compact-hero">
        <img
          className="main-img"
          src="/images/Norway_forest.jpg"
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
        <section className="email-module" aria-labelledby="email-module-title">
          <h2 id="email-module-title">{t("contacts.emailModuleTitle")}</h2>
          <p>{t("contacts.emailModuleIntro")}</p>
          <form
            aria-labelledby="email-module-title"
            onSubmit={handleEmailSubmit}
          >
            <div className="email-form-grid">
              <label>
                {t("contacts.name")}
                <input name="name" type="text" autoComplete="name" required />
              </label>
              <label>
                {t("contacts.email")}
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                />
              </label>
            </div>
            <label>
              {t("contacts.message")}
              <textarea name="message" rows="5" required />
            </label>
            <button type="submit">{t("contacts.sendEmail")}</button>
            {emailStatus && (
              <p className="email-form-status" role="alert">
                {emailStatus}
              </p>
            )}
          </form>
        </section>
      </div>
      <Footer />
    </div>
  );
}

export default Contacts;
