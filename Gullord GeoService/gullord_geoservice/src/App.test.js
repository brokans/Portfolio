jest.mock("react-slick", () => ({ children }) => children);

import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import i18n from "./i18n";

afterEach(async () => {
  await i18n.changeLanguage("nb");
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
    "/images/Norway_construction.jpg",
  );
  const languageButton = screen.getByRole("button", { name: /Velg språk/ });
  expect(
    screen.getByRole("heading", {
      name: "Fra tomt til ferdig løsning – med ett team",
    }),
  ).toBeInTheDocument();
  expect(container.querySelectorAll(".home-service-card")).toHaveLength(3);
  expect(
    screen.getByRole("heading", {
      name: "En tydelig plan fra første samtale",
    }),
  ).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Se våre tjenester" })).toHaveAttribute(
    "href",
    "/services",
  );
  const logos = screen.getAllByRole("img", { name: "Gullord GeoService" });
  expect(logos).toHaveLength(2);
  logos.forEach((logo) => {
    expect(logo).toHaveAttribute(
      "src",
      "/images/gullord-geoservice-logo.png",
    );
  });
  expect(screen.getByRole("contentinfo")).toHaveTextContent(
    `© ${new Date().getFullYear()} Alle rettigheter forbeholdt.`,
  );
  expect(languageButton).toHaveTextContent("🇳🇴");
  expect(document.documentElement.lang).toBe("nb");

  fireEvent.click(languageButton);
  expect(screen.getByRole("button", { name: "English" })).toHaveTextContent(
    "🇬🇧",
  );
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

test("uses the compact hero treatment on contact, service, and project pages", () => {
  const { container } = render(
    <BrowserRouter>
      <App />
    </BrowserRouter>,
  );

  for (const linkName of [
    "Be om et tilbud",
    "Tjenester",
    "Prosjekter",
    "Om oss",
  ]) {
    fireEvent.click(screen.getByRole("link", { name: linkName }));
    expect(container.querySelector(".compact-hero .main-img")).toBeInTheDocument();
  }
});

test("moves project photos into the landscaping service carousel", () => {
  const { container } = render(
    <BrowserRouter>
      <App />
    </BrowserRouter>,
  );

  fireEvent.click(screen.getByRole("link", { name: "Prosjekter" }));
  expect(
    screen.getByRole("link", { name: "Se landskapsarbeid" }),
  ).toHaveAttribute("href", "/services?topic=garden-design");
  expect(container.querySelector(".project img")).not.toBeInTheDocument();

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

test("shows company contact details on the contacts page and in the footer", () => {
  render(
    <BrowserRouter>
      <App />
    </BrowserRouter>,
  );

  fireEvent.click(screen.getByRole("link", { name: "Be om et tilbud" }));

  expect(screen.getByRole("heading", { name: "Kontakt oss" })).toBeInTheDocument();
  expect(screen.getAllByText("915934382")).toHaveLength(2);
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

  fireEvent.change(screen.getByLabelText("Navn"), {
    target: { value: "Ola Nordmann" },
  });
  fireEvent.change(screen.getByLabelText("E-post"), {
    target: { value: "ola@example.com" },
  });
  fireEvent.change(screen.getByLabelText("Melding"), {
    target: { value: "Jeg ønsker mer informasjon." },
  });
  fireEvent.click(
    screen.getByRole("button", { name: "Åpne e-postprogrammet" }),
  );

  expect(screen.getByRole("alert")).toHaveTextContent(
    "Mottakerens e-postadresse er ikke lagt inn ennå",
  );
});
