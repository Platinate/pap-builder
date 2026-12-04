import IFlaw from "./flaw";
import IGear from "./gear";
import IPerk from "./perk";
import IPower from "./power";

declare interface IHero {
  name: string;
  alias: string;
  team: string;
  motivation: string;
  // ABILITIES
  agility: number;
  intellect: number;
  might: number;
  perception: number;
  thoughness: number;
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
  edge: number;
  health: number;
  resolve: number;
  heroPoints: number;
  notes: string;
  description: string;
  details: string;
  connections: string;
  origin: string;
}

export default IHero;
