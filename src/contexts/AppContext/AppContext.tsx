import { useState, ReactNode } from "react";
import AppContext, { AppContextType, AppType } from ".";
import { BUDGETS } from "../../constants";

type Props = { children: ReactNode };

const DEFAULT_STATE: AppType = {
  budget: BUDGETS[0],
  hero: {
    name: "",
    alias: "",
    team: "",
    motivation: "",
    // ABILITIES
    agility: 0,
    intellect: 0,
    might: 0,
    perception: 0,
    thougness: 0,
    willpower: 0,
    // TALENTS
    academics: 0,
    charm: 0,
    command: 0,
    covert: 0,
    investigation: 0,
    medicine: 0,
    professional: 0,
    science: 0,
    streetwise: 0,
    survival: 0,
    technology: 0,
    vehicles: 0,
    // POWERS
    powers: [],
    // PERKS
    perks: [],
    // FLAWS
    flaws: [],
    // GEAR
    gear: [],
    edge: 0,
    health: 0,
    resolve: 0,
    heroPoints: 0,
    notes: "",
    description: "",
    details: "",
    connections: "",
    origin: "",
  },
};

export default function AppContextProvider({ children }: Props) {
  const [state, setState] = useState(DEFAULT_STATE);

  const context: AppContextType = { setState, state };

  return (
    // <ExampleContext value={context}> // v19
    <AppContext.Provider value={context}>{children}</AppContext.Provider>
  );
}
