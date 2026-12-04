import IFlaw from "./flaw";
import IGear from "./gear";
import IPerk from "./perk";
import IPower from "./power";

export interface IHero {
  name: string;
  alias: string;
  team: string;
  motivation: string;
  // ABILITIES
  agility: number;
  intellect: number;
  might: number;
  perception: number;
  toughness: number;
  willpower: number;
  // TALENTS
  academics: number;
  charm: number;
  command: number;
  covert: number;
  investigation: number;
  medicine: number;
  professional: number;
  science: number;
  streetwise: number;
  survival: number;
  technology: number;
  vehicles: number;
  // POWERS
  powers: IPower[];
  // PERKS
  perks: IPerk[];
  // FLAWS
  flaws: IFlaw[];
  // GEAR
  gear: IGear[];
  // DERIVED CHARACTERISTICS
  edge: number;
  health: number;
  resolve: number;
  heroPoints: number;
  // FINISHING TOUCHES
  notes: string;
  description: string;
  details: string;
  connections: string;
  origin: string;
  quote: string;
}

export const DEFAULT_HERO: IHero = {
  name: "",
  alias: "",
  team: "",
  motivation: "",
  agility: 0,
  intellect: 0,
  might: 0,
  perception: 0,
  toughness: 0,
  willpower: 0,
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
  powers: [],
  perks: [],
  flaws: [],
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
  quote: "",
};

export default IHero;
