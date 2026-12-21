import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Footer from "../components/Footer";
import ArrowUpRight from "../components/ArrowUpRight";
import contactDetails from "../contactDetails";
import "../styles/Contacts.css";

function Contacts() {
  const { t } = useTranslation();
  const [emailStatus, setEmailStatus] = React.useState("");
  const [isSending, setIsSending] = React.useState(false);

  const handleEmailSubmit = async (event) => {
    event.preventDefault();

    if (isSending) {
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);
    setEmailStatus("");
    setIsSending(true);

    try {
      const response = await fetch("https://formspree.io/f/xdezwlle", {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (!response.ok) {
        setEmailStatus("error");
        return;
      }

      form.reset();
      setEmailStatus("success");
    } catch (error) {
      setEmailStatus("error");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="contacts_container">
      <main className="contacts-page">
        <div className="contacts-shell">
          <div className="contacts-intro">
            <nav
              className="contacts-breadcrumb"
              aria-label={t("contacts.breadcrumb")}
            >
              <Link to="/">{t("contacts.home")}</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{t("nav.contacts")}</span>
            </nav>

            <div className="contacts-heading-row">
              <div className="contacts-title-block">
                <p className="contacts-eyebrow">{t("contacts.eyebrow")}</p>
                <h1>{t("contacts.title")}</h1>
              </div>
              <p className="contacts-lead">{t("contacts.intro")}</p>
            </div>
          </div>

          <div className="contacts-main-grid">
            <aside
              className="contact-info"
              aria-labelledby="contact-info-title"
            >
              <section className="contacts-direct">
                <p className="contacts-section-label">
                  {t("contacts.directEyebrow")}
                </p>
                <h2 id="contact-info-title">
                  {t("contacts.directTitle")}
                </h2>
                <p>{t("contacts.directIntro")}</p>
              </section>

              <div className="contacts-detail-list">
                {contactDetails.emailAddress && (
                  <div className="contacts-detail-row">
                    <p className="contacts-detail-label">
                      {t("contacts.email")}
                    </p>
                    <a href={`mailto:${contactDetails.emailAddress}`}>
                      {contactDetails.emailAddress}
                    </a>
                  </div>
                )}
                <div className="contacts-detail-row">
                  <p className="contacts-detail-label">
                    {t("contacts.phone")}
                  </p>
                  <div className="contacts-phone-list">
                    {contactDetails.people.map(({ name, phone, phoneLink }) => (
                      <p key={name}>
                        <span>{name}</span>
                        <a href={phoneLink}>{phone}</a>
                      </p>
                    ))}
                  </div>
                </div>
                <div className="contacts-detail-row">
                  <p className="contacts-detail-label">
                    {t("contacts.address")}
                  </p>
                  <a
                    href={contactDetails.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {contactDetails.address.map((line) => (
                      <span className="contacts-address-line" key={line}>
                        {line}
                      </span>
                    ))}
                  </a>
                </div>
              </div>

              <div className="contacts-start-note">
                <h3>{t("contacts.goodStartTitle")}</h3>
                <p>{t("contacts.goodStartIntro")}</p>
              </div>
            </aside>

            <section
              className="email-module"
              aria-labelledby="email-module-title"
            >
              <div className="email-module-intro">
                <h2 id="email-module-title">{t("contacts.emailModuleTitle")}</h2>
                <p>{t("contacts.emailModuleIntro")}</p>
                <p className="email-required-note">
                  {t("contacts.requiredNote")}
                </p>
              </div>
              <form
                aria-labelledby="email-module-title"
                onSubmit={handleEmailSubmit}
              >
                <div className="email-form-grid">
                  <label htmlFor="contact-name">
                    {t("contacts.name")} *
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder={t("contacts.namePlaceholder")}
                      disabled={isSending}
                      required
                    />
                  </label>
                  <label htmlFor="contact-email">
                    {t("contacts.email")} *
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder={t("contacts.emailPlaceholder")}
                      disabled={isSending}
                      required
                    />
                  </label>
                  <label htmlFor="contact-phone">
                    {t("contacts.phone")} ({t("contacts.optional")})
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder={t("contacts.phonePlaceholder")}
                      disabled={isSending}
                    />
                  </label>
                  <label htmlFor="contact-location">
                    {t("contacts.propertyLocation")} ({t("contacts.optional")})
                    <input
                      id="contact-location"
                      name="location"
                      type="text"
                      placeholder={t("contacts.locationPlaceholder")}
                      disabled={isSending}
                    />
                  </label>
                </div>
                <label htmlFor="contact-message">
                  {t("contacts.message")} *
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="5"
                    placeholder={t("contacts.messagePlaceholder")}
                    disabled={isSending}
                    required
                  />
                </label>
                <div className="email-form-submit">
                  <p>{t("contacts.privacyNote")}</p>
                  <button type="submit" disabled={isSending}>
                    {t(isSending ? "contacts.sendingEmail" : "contacts.sendEmail")}
                    <ArrowUpRight />
                  </button>
                  {emailStatus && (
                    <p
                      className="email-form-status"
                      role={emailStatus === "error" ? "alert" : "status"}
                    >
                      {t(
                        emailStatus === "error"
                          ? "contacts.emailError"
                          : "contacts.emailSuccess",
                      )}
                    </p>
                  )}
                </div>
              </form>
            </section>
          </div>
        </div>

        <section className="contacts-help" aria-labelledby="contacts-help-title">
          <div className="contacts-help-inner">
            <div className="contacts-help-copy">
              <p className="contacts-section-label">
                {t("contacts.helpEyebrow")}
              </p>
              <h2 id="contacts-help-title">{t("contacts.helpTitle")}</h2>
              <p>{t("contacts.helpIntro")}</p>
            </div>
            <Link className="contacts-help-link" to="/services">
              {t("contacts.helpLink")}
              <ArrowUpRight />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default Contacts;
