import { AbilityKey, POWER_SOURCES } from "../constants";
import IModifier from "./modifier";

export type PowerSource = (typeof POWER_SOURCES)[number];
export type PowerCostType = "per_rank" | "flat";

export interface IPowerDefinition {
  name: string;
  description: string;
  cost: number;
  costType: PowerCostType;
  multipleBuy: boolean;
  baseRank: AbilityKey | null;
  affectsResolve?: boolean;
}

export interface IPower extends IPowerDefinition {
  source: PowerSource;
  rank: number;
  scalable?: boolean;
  modifiers?: IModifier[];
}

export default IPower;
