import {
  ABILITY_KEYS,
  ABILITY_LABELS,
  BudgetType,
  TALENT_KEYS,
  TALENT_LABELS,
} from "../constants";
import IHero from "../models/hero";
import IPower from "../models/power";

export interface DerivedStats {
  edge: number;
  health: number;
  resolve: number;
  heroPointsSpent: number;
  heroPointsRemaining: number;
}

export interface ClampResult {
  hero: IHero;
  trimmedFields: string[];
}

export function clampRank(value: number, limit: number, min = 0): number {
  if (Number.isNaN(value)) return min;
  return Math.min(Math.max(value, min), limit);
}

export function getEffectivePowerRank(
  power: Partial<IPower>,
  hero: Partial<IHero>,
): number {
  if (power.costType === "flat") return 0;
  const base = power.baseRank ? Number(hero[power.baseRank] ?? 0) : 0;
  return base + Number(power.rank ?? 0);
}

export function getMaxPurchasedPowerRank(
  power: Partial<IPower>,
  hero: Partial<IHero>,
  limit: number,
): number {
  if (power.costType === "flat") return 0;
  const base = power.baseRank ? Number(hero[power.baseRank] ?? 0) : 0;
  return Math.max(0, limit - base);
}

export function clampHeroTraitsToLimit(hero: IHero, limit: number): ClampResult {
  const trimmedFields: string[] = [];
  const nextHero: IHero = {
    ...hero,
    powers: hero.powers ? hero.powers.map((p) => ({ ...p })) : [],
  };

  for (const key of ABILITY_KEYS) {
    const current = Number(nextHero[key] ?? 0);
    if (current > limit) {
      nextHero[key] = limit;
      trimmedFields.push(ABILITY_LABELS[key]);
    }
  }

  for (const key of TALENT_KEYS) {
    const current = Number(nextHero[key] ?? 0);
    if (current > limit) {
      nextHero[key] = limit;
      trimmedFields.push(TALENT_LABELS[key]);
    }
  }

  nextHero.powers = nextHero.powers.map((power) => {
    if (power.costType === "flat") return power;
    const maxPurchased = getMaxPurchasedPowerRank(power, nextHero, limit);
    if (power.rank > maxPurchased) {
      trimmedFields.push(power.name);
      return { ...power, rank: maxPurchased };
    }
    return power;
  });

  return { hero: nextHero, trimmedFields };
}

export function calculatePowerCost(power: Partial<IPower>): number {
  const baseCost = Number(power.cost ?? 0);
  const modifiers = power.modifiers ?? [];

  const flatModTotal = modifiers
    .filter((mod) => mod.costMode === "flat" || !mod.costMode)
    .reduce((sum, mod) => sum + Number(mod.cost ?? 0), 0);

  if (power.costType === "flat") {
    if (baseCost === 0 && modifiers.length === 0) {
      return 0;
    }
    return Math.max(1, baseCost + flatModTotal);
  }

  const rank = Number(power.rank ?? 0);
  if (rank <= 0) {
    return 0;
  }

  let effectiveCostPerRank = baseCost;
  for (const mod of modifiers) {
    if (mod.costMode === "per_rank_delta") {
      effectiveCostPerRank += Number(mod.cost ?? 0);
    }
  }
  effectiveCostPerRank = Math.max(0.5, effectiveCostPerRank);

  const perRankReductions = modifiers.filter(
    (mod) => mod.costMode === "per_rank_reduction",
  ).length;

  for (let i = 0; i < perRankReductions; i++) {
    if (effectiveCostPerRank > 1) {
      effectiveCostPerRank -= 1;
    } else if (effectiveCostPerRank === 1) {
      effectiveCostPerRank = 0.5;
    }
  }

  const rawTotal = effectiveCostPerRank * rank + flatModTotal;
  const minCost = rank * 0.5;
  return Math.max(minCost, rawTotal);
}

export function calculateBudgetSpent(hero: Partial<IHero>): number {
  let total = 0;

  for (const key of ABILITY_KEYS) {
    total += Number(hero[key] ?? 0);
  }

  for (const key of TALENT_KEYS) {
    total += Number(hero[key] ?? 0);
  }

  if (hero.powers && hero.powers.length > 0) {
    const powerPoints = hero.powers.reduce(
      (sum, power) => sum + calculatePowerCost(power),
      0,
    );
    total += Math.ceil(powerPoints);
  }

  if (hero.perks && hero.perks.length > 0) {
    total += hero.perks.reduce((sum, perk) => sum + Number(perk.cost ?? 0), 0);
  }

  if (hero.gear && hero.gear.length > 0) {
    total += hero.gear.reduce((sum, item) => sum + Number(item.cost ?? 0), 0);
  }

  return total;
}

export function calculateDerivedStats(
  hero: Partial<IHero>,
  budget: BudgetType,
): DerivedStats {
  const agility = Number(hero.agility ?? 0);
  const intellect = Number(hero.intellect ?? 0);
  const might = Number(hero.might ?? 0);
  const perception = Number(hero.perception ?? 0);
  const toughness = Number(hero.toughness ?? 0);
  const willpower = Number(hero.willpower ?? 0);

  const edge = perception + Math.max(agility, intellect);

  const health = Math.ceil(
    Math.max((toughness + might) / 2, (toughness + willpower) / 2),
  );

  const abilityMax = Math.max(
    agility,
    intellect,
    might,
    perception,
    toughness,
    willpower,
  );

  const combatPowerMax = (hero.powers ?? []).reduce((max, power) => {
    if (power.costType === "flat" || power.affectsResolve === false) {
      return max;
    }
    const effective = getEffectivePowerRank(power, hero);
    return Math.max(max, effective);
  }, 0);

  const highestRank = Math.max(abilityMax, combatPowerMax);
  const baseResolve =
    highestRank > 0 ? Math.max(0, (budget.limit - highestRank) * 2) : 0;

  const flawBonusResolve = (hero.flaws ?? []).reduce(
    (sum, flaw) => sum + Number(flaw.bonusResolve ?? 0),
    0,
  );

  const resolve = baseResolve + flawBonusResolve;

  const heroPointsSpent = calculateBudgetSpent(hero);
  const heroPointsRemaining = budget.budget - heroPointsSpent;

  return {
    edge,
    health,
    resolve,
    heroPointsSpent,
    heroPointsRemaining,
  };
}
