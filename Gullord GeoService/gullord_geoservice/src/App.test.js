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

  render(
    <BrowserRouter>
      <App />
    </BrowserRouter>,
  );

  expect(
    screen.getByRole("heading", { name: "Landmåling" }),
  ).toBeInTheDocument();
  expect(document.documentElement.lang).toBe("nb");

  fireEvent.change(screen.getByRole("combobox", { name: "Velg språk" }), {
    target: { value: "sv" },
  });

  expect(
    await screen.findByRole("heading", { name: "Lantmäteri" }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: "Våra tjänster" }),
  ).toBeInTheDocument();
  expect(document.documentElement.lang).toBe("sv");
});
