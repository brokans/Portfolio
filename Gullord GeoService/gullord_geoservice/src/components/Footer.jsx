import React from "react";
import { useTranslation } from "react-i18next";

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

              <div className="col-md-4 col-lg-3 col-xl-3 mx-auto mb-md-0 mb-4">
                <h6 className="text-uppercase fw-bold mb-4">
                  {t("footer.contactTitle")}
                </h6>
                <p>
                  mariobrokans@gmail.com
                </p>
                <p>
                  + 372 56 778 527
                </p>
              </div>
            </div>
          </div>
        </section>

        <div className="text-center p-4">
          {t("footer.copyright")} <br />
          {t("footer.trademarks")}
        </div>
      </footer>
    </div>
  );
}

export default Footer;
