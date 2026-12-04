import fs from "fs";
import path from "path";
import { PDFDocument } from "pdf-lib";
import { BUDGETS } from "../constants";
import { DEFAULT_HERO, IHero } from "../models/hero";
import { buildHeroPdfFilename, fillHeroSheetPdf } from "./pdfExport";

describe("pdfExport", () => {
  const pdfPath = path.resolve(
    __dirname,
    "../assets/Prowlers_&_Paragons_Ultimate_Edition_Hero_Sheet_FR.pdf",
  );

  test("fills Hero Sheet PDF fields accurately in French", async () => {
    const templateBytes = new Uint8Array(fs.readFileSync(pdfPath));
    const hero: IHero = {
      ...DEFAULT_HERO,
      name: "Claire Martin",
      alias: "Éclair",
      team: "Les Sentinelles",
      quote: "Plus vite que l'ombre !",
      agility: 6,
      intellect: 4,
      might: 5,
      perception: 5,
      toughness: 6,
      willpower: 5,
      academics: 3,
      motivation: "Justice",
      powers: [
        {
          name: "Flight",
          description: "Fly",
          cost: 1,
          costType: "per_rank",
          multipleBuy: false,
          baseRank: null,
          affectsResolve: false,
          source: "super",
          rank: 8,
          modifiers: [
            { name: "Subtle", kind: "pro", cost: 2, costMode: "flat" },
            { name: "Gliding", kind: "con", cost: -2, costMode: "flat" },
          ],
        },
      ],
      perks: [
        {
          name: "Contacts",
          cost: 1,
          description: "Contacts",
          notes: "Police",
        },
      ],
      flaws: [
        {
          name: "Enemy",
          description: "Enemy",
          bonusResolve: 1,
          notes: "Dr. Ombre",
        },
      ],
      gear: [
        {
          name: "Grappin",
          description: "Portée 30m",
          cost: 0,
        },
      ],
    };

    const outputBytes = await fillHeroSheetPdf(
      templateBytes,
      hero,
      BUDGETS[2], // Standard: 125 HP, Cap 12
      "fr",
    );

    const loaded = await PDFDocument.load(outputBytes);
    const form = loaded.getForm();

    expect(form.getTextField("Name").getText()).toBe("Claire Martin");
    expect(form.getTextField("Alias").getText()).toBe("Éclair");
    expect(form.getTextField("Team").getText()).toBe("Les Sentinelles");
    expect(form.getTextField("Quote").getText()).toBe("Plus vite que l'ombre !");
    expect(form.getTextField("AGI").getText()).toBe("6d");
    expect(form.getTextField("TOU").getText()).toBe("6d");
    expect(form.getTextField("ACA").getText()).toBe("3d");
    expect(form.getTextField("Edge").getText()).toBe("11");
    expect(form.getTextField("Health").getText()).toBe("6");
    expect(form.getTextField("Power1").getText()).toBe(
      "Vol 8d (+Subtil, -Vol Plané)",
    );
    expect(form.getTextField("Source1").getText()).toBe("Super");
    expect(form.getTextField("Perk1").getText()).toBe("Contacts (Police)");
    expect(form.getTextField("Flaw1").getText()).toBe("Ennemi (Dr. Ombre)");
    expect(form.getTextField("Motivation").getText()).toBe("Justice");
    expect(form.getTextField("Gear1").getText()).toBe("Grappin — Portée 30m");
  });

  test("buildHeroPdfFilename sanitizes hero alias/name", () => {
    expect(buildHeroPdfFilename({ ...DEFAULT_HERO, alias: "Shadow Knight!" })).toBe(
      "Shadow_Knight_sheet.pdf",
    );
    expect(buildHeroPdfFilename(DEFAULT_HERO)).toBe("hero_sheet.pdf");
  });
});
