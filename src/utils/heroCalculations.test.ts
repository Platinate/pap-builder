import { BUDGETS } from "../constants";
import { DEFAULT_HERO, IHero } from "../models/hero";
import {
  calculateBudgetSpent,
  calculateDerivedStats,
  calculatePowerCost,
  clampHeroTraitsToLimit,
  clampRank,
} from "./heroCalculations";

describe("heroCalculations", () => {
  const streetBudget = BUDGETS[0]; // 75 pts, cap 8
  const standardBudget = BUDGETS[2]; // 125 pts, cap 12

  test("clampRank constrains numbers within [min, limit]", () => {
    expect(clampRank(14, 8)).toBe(8);
    expect(clampRank(-3, 8)).toBe(0);
    expect(clampRank(5, 8)).toBe(5);
    expect(clampRank(Number.NaN, 8)).toBe(0);
  });

  test("clampHeroTraitsToLimit trims abilities, talents, and ranked powers", () => {
    const hero: IHero = {
      ...DEFAULT_HERO,
      agility: 10,
      might: 6,
      academics: 12,
      powers: [
        {
          name: "Blast",
          description: "Ranged attack",
          cost: 1,
          costType: "per_rank",
          multipleBuy: true,
          baseRank: null,
          source: "super",
          rank: 11,
        },
        {
          name: "Evasion",
          description: "Uses Agility as baseline",
          cost: 0.5,
          costType: "per_rank",
          multipleBuy: false,
          baseRank: "agility",
          source: "trained",
          rank: 4,
        },
        {
          name: "Communications",
          description: "Flat cost power",
          cost: 3,
          costType: "flat",
          multipleBuy: false,
          baseRank: null,
          source: "tech",
          rank: 0,
        },
      ],
    };

    const { hero: trimmed, trimmedFields } = clampHeroTraitsToLimit(hero, 8);

    expect(trimmed.agility).toBe(8);
    expect(trimmed.might).toBe(6);
    expect(trimmed.academics).toBe(8);
    expect(trimmed.powers[0].rank).toBe(8);
    // Agility was trimmed to 8, so Evasion (baseRank agility) max purchased rank is 0
    expect(trimmed.powers[1].rank).toBe(0);
    expect(trimmed.powers[2].rank).toBe(0);
    expect(trimmedFields).toEqual(
      expect.arrayContaining(["Agility", "Academics", "Blast", "Evasion"]),
    );
  });

  test("calculateBudgetSpent sums abilities, talents, powers (with 0.5 rounding), perks, and gear", () => {
    const hero: IHero = {
      ...DEFAULT_HERO,
      agility: 5,
      might: 4,
      academics: 3,
      powers: [
        {
          name: "Flight",
          description: "Fly",
          cost: 1,
          costType: "per_rank",
          multipleBuy: false,
          baseRank: null,
          source: "super",
          rank: 6,
        },
        {
          name: "Blind",
          description: "Half cost",
          cost: 0.5,
          costType: "per_rank",
          multipleBuy: false,
          baseRank: null,
          source: "super",
          rank: 3, // 1.5 -> ceil to 2
        },
        {
          name: "Communications",
          description: "Flat cost",
          cost: 3,
          costType: "flat",
          multipleBuy: false,
          baseRank: null,
          source: "tech",
          rank: 0,
        },
      ],
      perks: [{ name: "Fame", cost: 3, description: "Famous" }],
      flaws: [{ name: "Wanted", description: "Hunted", bonusResolve: 1 }],
    };

    // 5 + 4 + 3 = 12; powers = ceil(6 + 1.5 + 3) = 11; perks = 3; flaws = 0 => 26
    expect(calculateBudgetSpent(hero)).toBe(26);
  });

  test("calculateDerivedStats computes Edge, Health, and Resolve per PPUE rules", () => {
    const hero: IHero = {
      ...DEFAULT_HERO,
      agility: 6,
      intellect: 4,
      might: 8,
      perception: 5,
      toughness: 7,
      willpower: 5,
      powers: [
        {
          name: "Flight",
          description: "Non-combat movement power",
          cost: 1,
          costType: "per_rank",
          multipleBuy: false,
          baseRank: null,
          affectsResolve: false,
          source: "super",
          rank: 12,
        },
        {
          name: "Blast",
          description: "Combat power",
          cost: 1,
          costType: "per_rank",
          multipleBuy: true,
          baseRank: null,
          affectsResolve: true,
          source: "super",
          rank: 10,
        },
      ],
      flaws: [
        { name: "Wanted", description: "Plot Hook", bonusResolve: 1 },
        { name: "Vulnerability", description: "Condition", bonusResolve: 1 },
      ],
    };

    const stats = calculateDerivedStats(hero, standardBudget);

    // Edge = Perception (5) + max(Agility 6, Intellect 4) = 11
    expect(stats.edge).toBe(11);
    // Health = ceil(max((7+8)/2, (7+5)/2)) = ceil(7.5) = 8
    expect(stats.health).toBe(8);
    // Highest ability/combat power = Blast 10 (Flight ignored); (12 - 10) * 2 = 4 + 2 flaws = 6
    expect(stats.resolve).toBe(6);
    expect(stats.heroPointsSpent).toBe(57);
    expect(stats.heroPointsRemaining).toBe(68);
  });

  test("calculateDerivedStats handles empty hero cleanly", () => {
    const stats = calculateDerivedStats(DEFAULT_HERO, streetBudget);
    expect(stats.edge).toBe(0);
    expect(stats.health).toBe(0);
    expect(stats.resolve).toBe(0);
    expect(stats.heroPointsSpent).toBe(0);
    expect(stats.heroPointsRemaining).toBe(75);
  });

  test("calculatePowerCost applies flat Pros/Cons, Overkill/Weak per-rank reduction, and PPUE minimum floor", () => {
    // Blast 8d (1/rank) + Penetrating (+4) + Item (-1) = 8 + 3 = 11 HP
    expect(
      calculatePowerCost({
        cost: 1,
        costType: "per_rank",
        rank: 8,
        modifiers: [
          { name: "Penetrating", kind: "pro", cost: 4, costMode: "flat" },
          { name: "Item", kind: "con", cost: -1, costMode: "flat" },
        ],
      }),
    ).toBe(11);

    // Blast 6d (1/rank) + Weak (reduces 1/rank -> 0.5/rank) = 3 HP
    expect(
      calculatePowerCost({
        cost: 1,
        costType: "per_rank",
        rank: 6,
        modifiers: [
          { name: "Weak", kind: "con", cost: -1, costMode: "per_rank_reduction" },
        ],
      }),
    ).toBe(3);

    // Mind Control 6d (2/rank) + Overkill (reduces 2/rank -> 1/rank) = 6 HP
    expect(
      calculatePowerCost({
        cost: 2,
        costType: "per_rank",
        rank: 6,
        modifiers: [
          { name: "Overkill", kind: "con", cost: -1, costMode: "per_rank_reduction" },
        ],
      }),
    ).toBe(6);

    // Minimum floor: Blast 4d (4 HP) + Burnout (-4) + Costly (-4) -> min 0.5/rank = 2 HP
    expect(
      calculatePowerCost({
        cost: 1,
        costType: "per_rank",
        rank: 4,
        modifiers: [
          { name: "Burnout", kind: "con", cost: -4, costMode: "flat" },
          { name: "Costly", kind: "con", cost: -4, costMode: "flat" },
        ],
      }),
    ).toBe(2);

    // Flat power minimum floor: Communications (3 HP) + Burnout (-4) -> min 1 HP
    expect(
      calculatePowerCost({
        cost: 3,
        costType: "flat",
        rank: 0,
        modifiers: [
          { name: "Burnout", kind: "con", cost: -4, costMode: "flat" },
        ],
      }),
    ).toBe(1);

    // Per-rank delta (power-specific): Elemental Control 6d (3/rank) + Matter Creation (+1/rank) = 24 HP
    expect(
      calculatePowerCost({
        cost: 3,
        costType: "per_rank",
        rank: 6,
        modifiers: [
          { name: "Matter Creation", kind: "pro", cost: 1, costMode: "per_rank_delta" },
        ],
      }),
    ).toBe(24);

    // Per-rank delta (con): Elemental Control 6d (3/rank) + Only Control (-1/rank) = 12 HP
    expect(
      calculatePowerCost({
        cost: 3,
        costType: "per_rank",
        rank: 6,
        modifiers: [
          { name: "Only Control", kind: "con", cost: -1, costMode: "per_rank_delta" },
        ],
      }),
    ).toBe(12);
  });
});
