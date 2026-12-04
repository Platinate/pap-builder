export type ModifierKind = "pro" | "con";
export type ModifierCostMode = "flat" | "per_rank_reduction" | "per_rank_delta";

export interface IModifierDefinition {
  name: string;
  kind: ModifierKind;
  costOptions: number[];
  costMode: ModifierCostMode;
  description: string;
  conflictsWith?: string[];
  scope?: "general" | "power";
}

export interface IModifier {
  name: string;
  kind: ModifierKind;
  cost: number;
  costMode: ModifierCostMode;
  notes?: string;
}

export default IModifier;
