export type BudgetType = {
  name: string;
  budget: number;
  limit: number;
};

export const BUDGETS: BudgetType[] = [
  { name: "Street Level", budget: 75, limit: 8 },
  { name: "Low Level", budget: 100, limit: 10 },
  { name: "Standard", budget: 125, limit: 12 },
  { name: "High Level", budget: 150, limit: 16 },
  { name: "Legendary", budget: 175, limit: 20 },
  { name: "Iconic", budget: 200, limit: 24 },
];

export const ABILITY_KEYS = [
  "agility",
  "intellect",
  "might",
  "perception",
  "toughness",
  "willpower",
] as const;

export type AbilityKey = (typeof ABILITY_KEYS)[number];

export const ABILITY_LABELS: Record<AbilityKey, string> = {
  agility: "Agility",
  intellect: "Intellect",
  might: "Might",
  perception: "Perception",
  toughness: "Toughness",
  willpower: "Willpower",
};

export const TALENT_KEYS = [
  "academics",
  "charm",
  "command",
  "covert",
  "investigation",
  "medicine",
  "professional",
  "science",
  "streetwise",
  "survival",
  "technology",
  "vehicles",
] as const;

export type TalentKey = (typeof TALENT_KEYS)[number];

export const TALENT_LABELS: Record<TalentKey, string> = {
  academics: "Academics",
  charm: "Charm",
  command: "Command",
  covert: "Covert",
  investigation: "Investigation",
  medicine: "Medicine",
  professional: "Professional",
  science: "Science",
  streetwise: "Streetwise",
  survival: "Survival",
  technology: "Technology",
  vehicles: "Vehicles",
};

export const POWER_SOURCES = [
  "innate",
  "magic",
  "psychic",
  "super",
  "tech",
  "trained",
] as const;

export const MAX_STARTING_FLAWS = 3;
