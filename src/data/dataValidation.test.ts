import powers from "./powers.json";
import perks from "./perks.json";
import flaws from "./flaws.json";
import motivations from "./motivations.json";
import powerSpecificProsCons from "./powerSpecificProsCons.json";
import prosCons from "./prosCons.json";
import powersFr from "./fr/powers.fr.json";
import perksFr from "./fr/perks.fr.json";
import flawsFr from "./fr/flaws.fr.json";
import motivationsFr from "./fr/motivations.fr.json";
import powerSpecificProsConsFr from "./fr/powerSpecificProsCons.fr.json";
import prosConsFr from "./fr/prosCons.fr.json";
import { ABILITY_KEYS } from "../constants";

type TranslationMap = Record<string, { name: string; description: string }>;

function expectFullFrenchCoverage(
  items: Array<{ name: string }>,
  frMap: TranslationMap,
) {
  for (const item of items) {
    const entry = frMap[item.name];
    expect(entry).toBeDefined();
    expect(entry.name.trim().length).toBeGreaterThan(0);
    expect(entry.description.trim().length).toBeGreaterThan(0);
  }
}

describe("PPUE reference JSON datasets", () => {
  test("powers.json has valid, unique power entries", () => {
    expect(powers.length).toBeGreaterThanOrEqual(120);
    const names = new Set<string>();
    for (const power of powers) {
      expect(power.name.trim().length).toBeGreaterThan(0);
      expect(names.has(power.name)).toBe(false);
      names.add(power.name);
      expect(power.description.trim().length).toBeGreaterThan(0);
      expect(typeof power.cost).toBe("number");
      expect(power.cost).toBeGreaterThanOrEqual(0);
      expect(["per_rank", "flat"]).toContain(power.costType);
      expect(typeof power.multipleBuy).toBe("boolean");
      if (power.baseRank !== null) {
        expect(ABILITY_KEYS).toContain(power.baseRank);
      }
    }
  });

  test("perks.json has valid, unique perk entries", () => {
    expect(perks.length).toBeGreaterThanOrEqual(12);
    const names = new Set<string>();
    for (const perk of perks) {
      expect(perk.name.trim().length).toBeGreaterThan(0);
      expect(names.has(perk.name)).toBe(false);
      names.add(perk.name);
      expect(typeof perk.cost).toBe("number");
      expect(perk.cost).toBeGreaterThan(0);
      expect(perk.description.trim().length).toBeGreaterThan(0);
    }
  });

  test("flaws.json has valid, unique flaw entries", () => {
    expect(flaws.length).toBeGreaterThanOrEqual(45);
    const names = new Set<string>();
    for (const flaw of flaws) {
      expect(flaw.name.trim().length).toBeGreaterThan(0);
      expect(names.has(flaw.name)).toBe(false);
      names.add(flaw.name);
      expect(flaw.description.trim().length).toBeGreaterThan(0);
    }
  });

  test("motivations.json has all 12 PPUE motivations", () => {
    expect(motivations).toHaveLength(12);
    const names = new Set<string>();
    for (const motivation of motivations) {
      expect(motivation.name.trim().length).toBeGreaterThan(0);
      expect(names.has(motivation.name)).toBe(false);
      names.add(motivation.name);
      expect(motivation.description.trim().length).toBeGreaterThan(0);
    }
  });

  test("French overlay JSON files cover 100% of base entries", () => {
    expectFullFrenchCoverage(powers, powersFr as TranslationMap);
    expectFullFrenchCoverage(perks, perksFr as TranslationMap);
    expectFullFrenchCoverage(flaws, flawsFr as TranslationMap);
    expectFullFrenchCoverage(motivations, motivationsFr as TranslationMap);
    expectFullFrenchCoverage(prosCons, prosConsFr as TranslationMap);

    const powerNames = new Set(powers.map((p) => p.name));
    const specificFrMap = powerSpecificProsConsFr as TranslationMap;
    for (const [powerName, mods] of Object.entries(powerSpecificProsCons)) {
      expect(powerNames.has(powerName)).toBe(true);
      for (const mod of mods) {
        const entry = specificFrMap[`${powerName}::${mod.name}`];
        expect(entry).toBeDefined();
        expect(entry.name.trim().length).toBeGreaterThan(0);
        expect(entry.description.trim().length).toBeGreaterThan(0);
      }
    }
  });
});
