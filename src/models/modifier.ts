export type ModifierKind = "pro" | "con";
export type ModifierCostMode = "flat" | "per_rank_reduction";

export interface IModifierDefinition {
  name: string;
  kind: ModifierKind;
  costOptions: number[];
  costMode: ModifierCostMode;
  description: string;
  conflictsWith?: string[];
}

export interface IModifier {
  name: string;
  kind: ModifierKind;
  cost: number;
  costMode: ModifierCostMode;
  notes?: string;
}

export default IModifier;
