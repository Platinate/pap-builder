import { createContext, Dispatch, SetStateAction } from "react";
import IHero from "../../models/hero";
import { BudgetType } from "../../constants";

export type AppType = {
  budget: BudgetType;
  hero: IHero;
};

export type AppContextType = {
  state: AppType;
  setState: Dispatch<SetStateAction<AppType>>;
};

const AppContext = createContext<AppContextType>({} as AppContextType);

export default AppContext;
