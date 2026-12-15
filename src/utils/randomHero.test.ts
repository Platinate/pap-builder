import {
  ABILITY_KEYS,
  BUDGETS,
  MAX_STARTING_FLAWS,
  TALENT_KEYS,
} from "../constants";
import {
  calculateBudgetSpent,
  calculateDerivedStats,
  getEffectivePowerRank,
} from "./heroCalculations";
import { generateRandomHero } from "./randomHero";

function createSeededRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 0x100000000;
  };
}

describe("generateRandomHero", () => {
  test.each(BUDGETS)(
    "respects budget and rank cap across multiple runs for $name ($budget HP / $limit d)",
    (budget) => {
      for (let run = 0; run < 15; run++) {
        const rng = createSeededRng(1000 + budget.budget * 31 + run);
        const hero = generateRandomHero(budget, run % 2 === 0 ? "en" : "fr", rng);

        // Abilities within [1, limit]
        for (const key of ABILITY_KEYS) {
          expect(hero[key]).toBeGreaterThanOrEqual(1);
          expect(hero[key]).toBeLessThanOrEqual(budget.limit);
        }

        // Talents within [0, limit] and at least some allocated
        let talentTotal = 0;
        for (const key of TALENT_KEYS) {
          expect(hero[key]).toBeGreaterThanOrEqual(0);
          expect(hero[key]).toBeLessThanOrEqual(budget.limit);
          talentTotal += hero[key];
        }
        expect(talentTotal).toBeGreaterThan(0);

        // Powers respect effective rank cap and non-duplicate single-buy rules
        expect(hero.powers.length).toBeGreaterThan(0);
        const singleBuySeen = new Set<string>();
        for (const power of hero.powers) {
          if (!power.multipleBuy) {
            expect(singleBuySeen.has(power.name)).toBe(false);
            singleBuySeen.add(power.name);
          }
          if (power.costType === "per_rank") {
            expect(power.rank).toBeGreaterThanOrEqual(1);
            expect(getEffectivePowerRank(power, hero)).toBeLessThanOrEqual(
              budget.limit,
            );
          } else {
            expect(power.rank).toBe(0);
          }
        }

        // Flaws within [1, MAX_STARTING_FLAWS]
        expect(hero.flaws.length).toBeGreaterThanOrEqual(1);
        expect(hero.flaws.length).toBeLessThanOrEqual(MAX_STARTING_FLAWS);

        // Motivation, Gear, and Finalization identity fields populated
        expect(hero.motivation.length).toBeGreaterThan(0);
        expect(hero.gear.length).toBeGreaterThanOrEqual(1);
        expect(hero.alias.length).toBeGreaterThan(0);
        expect(hero.name.length).toBeGreaterThan(0);
        expect(hero.team.length).toBeGreaterThan(0);
        expect(hero.origin.length).toBeGreaterThan(0);
        expect(hero.description.length).toBeGreaterThan(0);
        expect(hero.connections.length).toBeGreaterThan(0);
        expect(hero.quote.length).toBeGreaterThan(0);

        // Abilities stay balanced and never dominate the Hero Point budget
        const abilitySpent = ABILITY_KEYS.reduce((sum, key) => sum + hero[key], 0);
        expect(abilitySpent).toBeLessThanOrEqual(
          Math.max(ABILITY_KEYS.length * 2, Math.floor(budget.budget * 0.35)),
        );

        // Total HP spent never exceeds budget
        const spent = calculateBudgetSpent(hero);
        expect(spent).toBeGreaterThan(0);
        expect(spent).toBeLessThanOrEqual(budget.budget);

        const derived = calculateDerivedStats(hero, budget);
        expect(derived.heroPointsRemaining).toBeGreaterThanOrEqual(0);
        expect(hero.edge).toBe(derived.edge);
        expect(hero.health).toBe(derived.health);
        expect(hero.resolve).toBe(derived.resolve);
        expect(hero.heroPoints).toBe(derived.heroPointsSpent);
      }
    },
  );
});
