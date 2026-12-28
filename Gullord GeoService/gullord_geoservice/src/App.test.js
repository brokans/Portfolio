/* eslint-disable testing-library/no-container, testing-library/no-node-access */
import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { BrowserRouter, MemoryRouter } from "react-router-dom";
import App from "./App";
import i18n from "./i18n";

jest.mock("react-slick", () => ({ children }) => children);

const originalFetch = global.fetch;

afterEach(async () => {
  global.fetch = originalFetch;
  await i18n.changeLanguage("nb");
});

test("updates page metadata for navigation and language changes", async () => {
  const description = document.createElement("meta");
  description.name = "description";
  document.head.appendChild(description);

  const { container, unmount } = render(
    <MemoryRouter initialEntries={["/services?utm_source=test"]}>
      <App />
    </MemoryRouter>,
  );
  expect(document.title).toBe(
    "Oppmåling, avløp og arealplanlegging | Gullord GeoService",
  );
  expect(description.content).toContain("digitalisering av kart");
  expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://gullordgeoservice.no/services",
  );

  fireEvent.click(container.querySelector(".nav-contact"));
  expect(document.title).toBe("Kontakt oss i Lillehammer | Gullord GeoService");
  expect(description.content).toContain("Kontakt Gullord GeoService");
  expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://gullordgeoservice.no/contacts",
  );

  fireEvent.click(screen.getByRole("button", { name: /Velg språk/ }));
  fireEvent.click(screen.getByRole("button", { name: "English" }));
  expect(await screen.findByRole("heading", { name: "Send us an inquiry" })).toBeInTheDocument();
  expect(document.documentElement.lang).toBe("en");
  expect(document.title).toBe("Contact us in Lillehammer | Gullord GeoService");
  expect(description.content).toContain("land surveying");
  expect(document.querySelectorAll('link[rel="canonical"]')).toHaveLength(1);

  unmount();
  description.remove();
});
test("prioritizes optimized hero images and lazy-loads service images", () => {
  const home = render(
    <MemoryRouter initialEntries={["/"]}>
      <App />
    </MemoryRouter>,
  );
  const homeHero = home.container.querySelector(".home-hero-image");
  expect(homeHero).toHaveAttribute("src", "/images/Norway_construction-hero.jpg");
  expect(homeHero).toHaveAttribute("loading", "eager");
  expect(homeHero).toHaveAttribute("fetchpriority", "high");
  home.unmount();

  const services = render(
    <MemoryRouter initialEntries={["/services"]}>
      <App />
    </MemoryRouter>,
  );
  const servicesHero = services.container.querySelector(".compact-hero .main-img");
  expect(servicesHero).toHaveAttribute("src", "/images/Norway_lake-hero.jpg");
  expect(servicesHero).toHaveAttribute("loading", "eager");
  expect(servicesHero).toHaveAttribute("fetchpriority", "high");
  services.container.querySelectorAll(".service-media img").forEach((image) => {
    expect(image).toHaveAttribute("loading", "lazy");
  });
});

test("defaults to Norwegian and switches the site copy to Swedish", async () => {
  await i18n.changeLanguage("nb");

  const { container } = render(
    <BrowserRouter>
      <App />
    </BrowserRouter>,
  );

  expect(container.querySelector(".home-hero-image")).toHaveAttribute(
    "src",
    "/images/Norway_construction-hero.jpg",
  );
  expect(container.querySelector(".home-hero-image")).toHaveAttribute(
    "fetchpriority",
    "high",
  );
  expect(container.querySelector(".home-hero-image")).toHaveAttribute(
    "loading",
    "eager",
  );
  const languageButton = screen.getByRole("button", { name: /Velg språk/ });
  expect(
    screen.getByRole("heading", {
      name: "Fra tomt til ferdig løsning – med ett team",
    }),
  ).toBeInTheDocument();
  expect(container.querySelectorAll(".home-service-card")).toHaveLength(7);
  expect(
    screen.getByRole("heading", {
      name: "En tydelig plan fra første samtale",
    }),
  ).toBeInTheDocument();
  expect(
    screen.getAllByRole("heading", { name: "La oss snakke om tomten din" }),
  ).toHaveLength(1);
  expect(screen.getByRole("link", { name: "Se våre tjenester" })).toHaveAttribute(
    "href",
    "/services",
  );
  expect(
    screen.queryByRole("link", { name: "Prosjekter" }),
  ).not.toBeInTheDocument();
  expect(container.querySelector(".nav-contact")).toHaveTextContent("Kontakt");
  const logos = screen.getAllByRole("img", { name: "Gullord GeoService" });
  expect(logos).toHaveLength(1);
  logos.forEach((logo) => {
    expect(logo).toHaveAttribute(
      "src",
      "/images/gullord-geoservice-logo.png",
    );
  });
  expect(screen.getByRole("contentinfo")).toHaveTextContent(
    `© ${new Date().getFullYear()} Gullord GeoService`,
  );
  expect(languageButton.querySelector("img")).toHaveAttribute(
    "src",
    "/images/flags/norway.svg",
  );
  expect(document.documentElement.lang).toBe("nb");

  fireEvent.click(languageButton);
  expect(
    screen.getByRole("button", { name: "English" }).querySelector("img"),
  ).toHaveAttribute("src", "/images/flags/united-kingdom.svg");
  fireEvent.click(screen.getByRole("button", { name: "Svenska" }));

  expect(
    await screen.findByRole("heading", {
      name: "Från tomt till färdig lösning – med ett team",
    }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: "En partner. En helhetslösning." }),
  ).toBeInTheDocument();
  expect(container.querySelector(".nav-contact")).toHaveAttribute(
    "href",
    "/contacts",
  );
  expect(document.documentElement.lang).toBe("sv");
});

test("renders exactly one footer on every page", () => {
  for (const route of ["/", "/services", "/contacts", "/about"]) {
    const { unmount } = render(
      <MemoryRouter initialEntries={[route]}>
        <App />
      </MemoryRouter>,
    );
    expect(screen.getAllByRole("contentinfo")).toHaveLength(1);
    unmount();
  }
});

test("footer contact button scrolls the new page to the top", () => {
  const scrollTo = jest
    .spyOn(window, "scrollTo")
    .mockImplementation(() => {});
  jest.useFakeTimers();

  const { container } = render(
    <MemoryRouter initialEntries={["/"]}>
      <App />
    </MemoryRouter>,
  );

  scrollTo.mockClear();
  fireEvent.click(container.querySelector(".footer-cta-button"));
  jest.runOnlyPendingTimers();

  expect(scrollTo).toHaveBeenCalledWith({
    top: 0,
    left: 0,
    behavior: "auto",
  });

  scrollTo.mockRestore();
  jest.useRealTimers();
});

test("service links scroll to the selected service section", () => {
  const scrollTo = jest
    .spyOn(window, "scrollTo")
    .mockImplementation(() => {});
  jest.useFakeTimers();

  render(
    <MemoryRouter initialEntries={["/services?topic=land-surveying"]}>
      <App />
    </MemoryRouter>,
  );

  const element = document.getElementById("land-surveying");
  element.scrollIntoView = jest.fn();

  jest.runOnlyPendingTimers();

  expect(element.scrollIntoView).toHaveBeenCalledWith({
    behavior: "auto",
    block: "start",
  });
  expect(scrollTo).not.toHaveBeenCalled();

  delete element.scrollIntoView;
  scrollTo.mockRestore();
  jest.useRealTimers();
});

test("shows all seven services on the homepage and services page", () => {
  const { container } = render(
    <BrowserRouter>
      <App />
    </BrowserRouter>,
  );

  const expectedServices = [
    "Avløpsanlegg i spredt bebyggelse",
    "Uteanlegg",
    "Oppmåling",
    "Arealplanlegging",
    "Digitalisering av kart",
    "Situasjonsplaner og terrengprofiler",
    "Avløpssystemer",
  ];

  expectedServices.forEach((title) => {
    expect(screen.getByRole("heading", { name: title })).toBeInTheDocument();
  });

  fireEvent.click(screen.getByRole("link", { name: "Tjenester" }));

  expect(container.querySelectorAll(".service")).toHaveLength(7);
  expect(container.querySelectorAll(".service-media")).toHaveLength(7);
  expect(container.querySelectorAll(".service-media-placeholder")).toHaveLength(
    3,
  );
  expect(screen.getAllByText("Dette gjør vi")).toHaveLength(7);
  expect(
    screen.getByRole("heading", { name: "Geodetisk grunnlagskart" }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: "Tilknytning til koordinater" }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: "Situasjonsplaner" }),
  ).toBeInTheDocument();
});

test("translates the expanded service list into English and Swedish", async () => {
  await i18n.changeLanguage("en");
  render(
    <BrowserRouter>
      <App />
    </BrowserRouter>,
  );

  fireEvent.click(screen.getByRole("link", { name: "Services" }));
  expect(
    screen.getByRole("heading", { name: "Landscape Construction" }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole("heading", {
      name: "Site Plans and Terrain Profiles",
    }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole("link", { name: "Contacts" }),
  ).toHaveAttribute("href", "/contacts");
  expect(screen.getAllByText("What we do")).toHaveLength(7);

  fireEvent.click(
    screen.getByRole("button", { name: /Choose language: English/ }),
  );
  fireEvent.click(screen.getByRole("button", { name: "Svenska" }));
  expect(
    await screen.findByRole("heading", {
      name: "Markanvändningsplanering",
    }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: "Avloppssystem" }),
  ).toBeInTheDocument();
  expect(screen.getAllByText("Det här gör vi")).toHaveLength(7);
});

test("marks the current navigation page as active", () => {
  render(
    <BrowserRouter>
      <App />
    </BrowserRouter>,
  );

  const servicesLink = screen.getByRole("link", { name: "Tjenester" });
  fireEvent.click(servicesLink);

  expect(servicesLink).toHaveAttribute("aria-current", "page");
  expect(servicesLink).toHaveClass("active");
});

test("redirects old Projects URLs to the services page", async () => {
  render(
    <MemoryRouter initialEntries={["/projects"]}>
      <App />
    </MemoryRouter>,
  );

  expect(
    await screen.findByRole("heading", { name: "Tjenester" }),
  ).toBeInTheDocument();
});

test("uses a compact services hero and the updated contact and About layouts", () => {
  const { container } = render(
    <BrowserRouter>
      <App />
    </BrowserRouter>,
  );

  fireEvent.click(screen.getByRole("link", { name: "Tjenester" }));
  const servicesHero = container.querySelector(".compact-hero .main-img");
  expect(servicesHero).toHaveAttribute("src", "/images/Norway_lake-hero.jpg");
  expect(servicesHero).toHaveAttribute("fetchpriority", "high");
  expect(servicesHero).toHaveAttribute("loading", "eager");
  expect(container.querySelector(".service-media img")).toHaveAttribute(
    "loading",
    "lazy",
  );

  fireEvent.click(screen.getByRole("link", { name: "Om oss" }));
  expect(container.querySelector(".about-hero-image")).toHaveAttribute(
    "src",
    "/images/Norway_work.jpg",
  );
  expect(container.querySelectorAll(".about-principles-copy li")).toHaveLength(3);
  expect(container.querySelectorAll(".about-project-gallery figure")).toHaveLength(
    2,
  );

  fireEvent.click(container.querySelector(".nav-contact"));
  expect(container.querySelector(".contacts-page")).toBeInTheDocument();
  expect(container.querySelector(".compact-hero")).not.toBeInTheDocument();
});

test("translates the About page content into English and Swedish", async () => {
  await i18n.changeLanguage("en");
  render(
    <BrowserRouter>
      <App />
    </BrowserRouter>,
  );

  fireEvent.click(screen.getByRole("link", { name: "About us" }));
  expect(
    screen.getByRole("heading", {
      name: "One plot. Many connected decisions.",
    }),
  ).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "How we work" })).toBeInTheDocument();

  fireEvent.click(
    screen.getByRole("button", { name: /Choose language: English/ }),
  );
  fireEvent.click(screen.getByRole("button", { name: "Svenska" }));
  expect(
    await screen.findByRole("heading", {
      name: "En tomt. Många beslut som hänger ihop.",
    }),
  ).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Så arbetar vi" })).toBeInTheDocument();
});

test("shows landscaping photos in the service carousel", () => {
  const { container } = render(
    <BrowserRouter>
      <App />
    </BrowserRouter>,
  );

  fireEvent.click(screen.getByRole("link", { name: "Tjenester" }));
  expect(
    Array.from(
      container.querySelectorAll(".service-carousel img"),
      (image) => image.getAttribute("src"),
    ),
  ).toEqual([
    "/images/1b180091-fc4a-4214-8e42-b9045d563cd9.jpg",
    "/images/2e6fbfc6-0cc1-424c-87c2-26f670b8c388.jpg",
    "/images/641b8853-d902-47f8-ad57-e8b18795b8d7.jpg",
    "/images/ec1101e4-9829-4382-8ff8-883e4d20e8a0.jpg",
    "/images/89927085-8252-4b37-88e9-112911487726.jpg",
  ]);
});

test("translates the contact page into English and Swedish", async () => {
  await i18n.changeLanguage("en");
  render(
    <MemoryRouter initialEntries={["/contacts"]}>
      <App />
    </MemoryRouter>,
  );

  expect(
    screen.getByRole("heading", { name: "Let’s talk about your plans." }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: "Send us an inquiry" }),
  ).toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: /Choose language/ }));
  fireEvent.click(screen.getByRole("button", { name: "Svenska" }));

  expect(
    await screen.findByRole("heading", { name: "Låt oss prata om dina planer." }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: "Skicka en förfrågan" }),
  ).toBeInTheDocument();
});

test("shows company contact details on the contacts page and in the footer", () => {
  const { container } = render(
    <BrowserRouter>
      <App />
    </BrowserRouter>,
  );

  fireEvent.click(container.querySelector(".nav-contact"));

  expect(
    screen.getByRole("heading", { name: "La oss snakke om planene dine." }),
  ).toBeInTheDocument();
  expect(container.querySelector(".contacts-main-grid")).toBeInTheDocument();
  expect(container.querySelector(".email-form-grid")).toBeInTheDocument();
  expect(screen.getByLabelText("Telefon (valgfritt)")).toHaveAttribute(
    "type",
    "tel",
  );
  expect(
    screen.getByLabelText("Eiendommens beliggenhet (valgfritt)"),
  ).toBeInTheDocument();
  expect(
    screen.getByRole("heading", {
      name: "Usikker på hvilken tjeneste du trenger?",
    }),
  ).toBeInTheDocument();
  const footer = screen.getByRole("contentinfo");
  expect(footer).toHaveTextContent("Organisasjonsnummer: 915934382");
  const addressLinks = screen.getAllByRole("link", { name: /Storgata 117/ });
  expect(addressLinks).toHaveLength(2);
  addressLinks.forEach((link) =>
    expect(link).toHaveAttribute(
      "href",
      "https://www.google.com/maps/search/?api=1&query=Storgata%20117%2C%202615%20Lillehammer",
    ),
  );
  expect(
    screen.getAllByRole("link", { name: "+47 917 36 338" }),
  ).toHaveLength(2);
  expect(
    screen.getAllByRole("link", { name: "+47 908 60 841" }),
  ).toHaveLength(2);
  screen
    .getAllByRole("link", { name: "+47 917 36 338" })
    .forEach((link) => expect(link).toHaveAttribute("href", "tel:+4791736338"));
  screen
    .getAllByRole("link", { name: "+47 908 60 841" })
    .forEach((link) => expect(link).toHaveAttribute("href", "tel:+4790860841"));
  expect(footer).toHaveTextContent("Rita Gullord");
  expect(footer).toHaveTextContent("Tor Ivar Gullord");
  expect(footer).not.toHaveTextContent("LinkedIn");
  expect(footer).not.toHaveTextContent("Aurora Development");
  expect(footer.querySelector('a[href="/contacts"]')).toHaveTextContent(
    "Be om et tilbud",
  );

});

function fillContactForm() {
  fireEvent.change(screen.getByLabelText("Navn *"), {
    target: { value: "Ola Nordmann" },
  });
  fireEvent.change(screen.getByLabelText("E-post *"), {
    target: { value: "ola@example.com" },
  });
  fireEvent.change(screen.getByLabelText("Telefon (valgfritt)"), {
    target: { value: "12345678" },
  });
  fireEvent.change(screen.getByLabelText("Eiendommens beliggenhet (valgfritt)"), {
    target: { value: "Lillehammer" },
  });
  fireEvent.change(screen.getByLabelText("Melding *"), {
    target: { value: "Jeg ønsker mer informasjon." },
  });
}

test("sends contact form to Formspree and resets it after success", async () => {
  let resolveRequest;
  global.fetch = jest.fn(
    () => new Promise((resolve) => { resolveRequest = resolve; }),
  );
  render(
    <MemoryRouter initialEntries={["/contacts"]}>
      <App />
    </MemoryRouter>,
  );
  fillContactForm();
  const submitButton = screen.getByRole("button", { name: "Send forespørsel" });
  expect(submitButton.querySelector("svg")).toHaveAttribute(
    "aria-hidden",
    "true",
  );
  fireEvent.click(submitButton);

  const [url, options] = global.fetch.mock.calls[0];
  expect(url).toBe("https://formspree.io/f/xdezwlle");
  expect(options.method).toBe("POST");
  expect(options.headers.Accept).toBe("application/json");
  expect(Object.fromEntries(options.body.entries())).toEqual({
    name: "Ola Nordmann",
    email: "ola@example.com",
    phone: "12345678",
    location: "Lillehammer",
    message: "Jeg ønsker mer informasjon.",
  });
  expect(screen.getByRole("button", { name: /Sender/ })).toBeDisabled();
  expect(screen.getByLabelText("Navn *")).toBeDisabled();

  resolveRequest({ ok: true });
  expect(await screen.findByRole("status")).toHaveTextContent(
    "Forespørselen er sendt. Takk!",
  );
  expect(screen.getByLabelText("Navn *")).toHaveValue("");
  expect(screen.getByRole("button", { name: "Send forespørsel" })).toBeEnabled();
});

test.each([
  ["server error", () => Promise.resolve({ ok: false })],
  ["network error", () => Promise.reject(new Error("Network error"))],
])("preserves contact form and shows an error on %s", async (_, response) => {
  global.fetch = jest.fn(response);
  render(
    <MemoryRouter initialEntries={["/contacts"]}>
      <App />
    </MemoryRouter>,
  );
  fillContactForm();
  fireEvent.click(screen.getByRole("button", { name: "Send forespørsel" }));

  expect(await screen.findByRole("alert")).toHaveTextContent(
    "Forespørselen kunne ikke sendes",
  );
  expect(screen.getByLabelText("Navn *")).toHaveValue("Ola Nordmann");
  expect(screen.getByLabelText("Melding *")).toHaveValue(
    "Jeg ønsker mer informasjon.",
  );
  expect(screen.getByRole("button", { name: "Send forespørsel" })).toBeEnabled();
});
