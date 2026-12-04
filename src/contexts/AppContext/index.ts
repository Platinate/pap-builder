import { createContext, Dispatch, SetStateAction } from "react";
import IHero from "../../models/hero";
import { BudgetType } from "../../constants";
import { Locale } from "../../i18n/translations";

export type AppType = {
  budget: BudgetType;
  hero: IHero;
  locale: Locale;
};

export type AppContextType = {
  state: AppType;
  setState: Dispatch<SetStateAction<AppType>>;
};

const AppContext = createContext<AppContextType>({} as AppContextType);

export default AppContext;
