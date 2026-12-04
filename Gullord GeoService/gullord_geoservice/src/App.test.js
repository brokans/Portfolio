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

  expect(container.querySelector(".home-hero .main-img")).toHaveAttribute(
    "src",
    "/images/IMG-2486.jpg",
  );
  const languageButton = screen.getByRole("button", { name: /Velg språk/ });
  expect(
    screen.getByRole("heading", {
      name: "Fra oppmåling til ferdige uteområder",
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
  expect(languageButton).toHaveTextContent("🇳🇴");
  expect(document.documentElement.lang).toBe("nb");

  fireEvent.click(languageButton);
  expect(screen.getByRole("button", { name: "English" })).toHaveTextContent(
    "🇬🇧",
  );
  fireEvent.click(screen.getByRole("button", { name: "Svenska" }));

  expect(
    await screen.findByRole("heading", {
      name: "Från mätning till färdiga utemiljöer",
    }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: "Våra tjänster" }),
  ).toBeInTheDocument();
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

test("shows company contact details on the contacts page and in the footer", () => {
  render(
    <BrowserRouter>
      <App />
    </BrowserRouter>,
  );

  fireEvent.click(screen.getByRole("link", { name: "Kontakt" }));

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
});
