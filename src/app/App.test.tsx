import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import AppContextProvider from "../contexts/AppContext/AppContext";
import App from "./App";

jest.mock("@mui/x-charts/RadarChart", () => ({
  RadarChart: () => <div data-testid="radar-chart" />,
}));

beforeEach(() => {
  window.localStorage.setItem("pap-builder-locale", "en");
});

test("renders PAP Character Builder with all 7 wizard steps and derived stats", () => {
  render(
    <AppContextProvider>
      <App />
    </AppContextProvider>,
  );

  expect(screen.getByText(/Prowlers & Paragons/i)).toBeInTheDocument();
  expect(
    screen.getByText(/Ultimate Edition · Character Builder/i),
  ).toBeInTheDocument();
  expect(screen.getByText(/Hero Summary/i)).toBeInTheDocument();
  expect(screen.getByText("EDGE")).toBeInTheDocument();
  expect(screen.getByText("HEALTH")).toBeInTheDocument();
  expect(screen.getByText("RESOLVE")).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "EDGE" })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "HEALTH" })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "RESOLVE" })).toBeInTheDocument();
  expect(
    screen.getByRole("button", { name: "Power Level / Budget" }),
  ).toBeInTheDocument();

  for (const step of [
    "Abilities",
    "Talents",
    "Powers",
    "Perks",
    "Flaws",
    "Motivations",
    "Gears",
    "Finalization",
  ]) {
    expect(
      screen.getByRole("tab", { name: new RegExp(step, "i") }),
    ).toBeInTheDocument();
  }
});

test("switches UI language between English and French", () => {
  render(
    <AppContextProvider>
      <App />
    </AppContextProvider>,
  );

  fireEvent.click(screen.getByRole("button", { name: "Français" }));

  expect(screen.getByText(/Prowlers & Paragons/i)).toBeInTheDocument();
  expect(
    screen.getByText(/Ultimate Edition · Créateur de Personnage/i),
  ).toBeInTheDocument();
  expect(screen.getByText(/Fiche de Héros/i)).toBeInTheDocument();
  expect(screen.getByText("INITIATIVE")).toBeInTheDocument();
  expect(screen.getByText("SANTÉ")).toBeInTheDocument();
  expect(screen.getByText("DÉTERMINATION")).toBeInTheDocument();
  expect(screen.getByRole("tab", { name: /Pouvoirs/i })).toBeInTheDocument();
  expect(screen.getByRole("tab", { name: /Équipement/i })).toBeInTheDocument();
  expect(screen.getByRole("tab", { name: /Finalisation/i })).toBeInTheDocument();
});

test("fills all steps with a budget-compliant random hero when clicking Randomize", () => {
  render(
    <AppContextProvider>
      <App />
    </AppContextProvider>,
  );

  fireEvent.click(screen.getByRole("button", { name: /Randomize/i }));

  // Default tier is Street Level (75 HP, cap 8d): spent should be > 0 and never over budget
  expect(screen.queryByText(/over\)/i)).not.toBeInTheDocument();
  expect(screen.getByText(/left\)/i)).toBeInTheDocument();
  expect(screen.queryByText(/Not selected/i)).not.toBeInTheDocument();
});
