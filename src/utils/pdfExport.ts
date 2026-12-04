import { PDFDocument } from "pdf-lib";
import { BudgetType } from "../constants";
import { getLocalizedModifier, getLocalizedName } from "../i18n/localizeData";
import { Locale, translations } from "../i18n/translations";
import IHero from "../models/hero";
import {
  calculateDerivedStats,
  getEffectivePowerRank,
} from "./heroCalculations";

const MAX_POWER_SLOTS = 17;
const MAX_PERK_SLOTS = 5;
const MAX_FLAW_SLOTS = 5;
const MAX_GEAR_SLOTS = 5;

function setTextSafe(
  form: ReturnType<PDFDocument["getForm"]>,
  fieldName: string,
  value: string,
): void {
  try {
    const field = form.getTextField(fieldName);
    field.setText(value);
  } catch {
    // Ignore missing field names gracefully
  }
}

function formatRank(value: number | undefined): string {
  const num = Number(value ?? 0);
  return num > 0 ? `${num}d` : "";
}

export async function fillHeroSheetPdf(
  templateBytes: ArrayBuffer | Uint8Array,
  hero: IHero,
  budget: BudgetType,
  locale: Locale,
): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.load(templateBytes);
  const form = pdfDoc.getForm();
  const t = translations[locale];
  const derived = calculateDerivedStats(hero, budget);

  // Identity & Finishing Touches
  setTextSafe(form, "Name", hero.name || "");
  setTextSafe(form, "Alias", hero.alias || "");
  setTextSafe(form, "Team", hero.team || "");
  setTextSafe(
    form,
    "Motivation",
    hero.motivation
      ? getLocalizedName("motivations", hero.motivation, locale)
      : "",
  );
  setTextSafe(form, "Notes", hero.notes || "");
  setTextSafe(form, "Description", hero.description || "");
  setTextSafe(form, "Details", hero.details || "");
  setTextSafe(form, "Connections", hero.connections || "");
  setTextSafe(form, "Origin", hero.origin || "");
  setTextSafe(form, "Quote", hero.quote || "");

  // Abilities
  setTextSafe(form, "AGI", formatRank(hero.agility));
  setTextSafe(form, "INT", formatRank(hero.intellect));
  setTextSafe(form, "MIG", formatRank(hero.might));
  setTextSafe(form, "PER", formatRank(hero.perception));
  setTextSafe(form, "TOU", formatRank(hero.toughness));
  setTextSafe(form, "WIL", formatRank(hero.willpower));

  // Talents
  setTextSafe(form, "ACA", formatRank(hero.academics));
  setTextSafe(form, "CHA", formatRank(hero.charm));
  setTextSafe(form, "COM", formatRank(hero.command));
  setTextSafe(form, "COV", formatRank(hero.covert));
  setTextSafe(form, "INV", formatRank(hero.investigation));
  setTextSafe(form, "MED", formatRank(hero.medicine));
  setTextSafe(form, "PRO", formatRank(hero.professional));
  setTextSafe(form, "SCI", formatRank(hero.science));
  setTextSafe(form, "STR", formatRank(hero.streetwise));
  setTextSafe(form, "SUR", formatRank(hero.survival));
  setTextSafe(form, "TEC", formatRank(hero.technology));
  setTextSafe(form, "VEH", formatRank(hero.vehicles));

  // Derived Characteristics
  setTextSafe(form, "Edge", String(derived.edge));
  setTextSafe(form, "Health", String(derived.health));
  setTextSafe(form, "Resolve", String(derived.resolve));
  setTextSafe(form, "Hero", String(derived.heroPointsSpent));

  // Powers (up to 17 slots)
  const powers = (hero.powers ?? []).slice(0, MAX_POWER_SLOTS);
  powers.forEach((power, index) => {
    const slot = index + 1;
    const localizedName = getLocalizedName("powers", power.name, locale);
    const modText =
      power.modifiers && power.modifiers.length > 0
        ? ` (${power.modifiers
            .map(
              (m) =>
                `${m.kind === "pro" ? "+" : "-"}${getLocalizedModifier(power.name, m.name, "", locale).name}`,
            )
            .join(", ")})`
        : "";
    const powerLabel =
      power.costType === "flat"
        ? `${localizedName}${modText}`
        : `${localizedName} ${getEffectivePowerRank(power, hero)}d${modText}`;
    setTextSafe(form, `Power${slot}`, powerLabel);
    setTextSafe(form, `Source${slot}`, t.sources[power.source] ?? power.source);
  });

  // Perks (up to 5 slots)
  const perks = (hero.perks ?? []).slice(0, MAX_PERK_SLOTS);
  perks.forEach((perk, index) => {
    const localizedName = getLocalizedName("perks", perk.name, locale);
    const label = perk.notes?.trim()
      ? `${localizedName} (${perk.notes.trim()})`
      : localizedName;
    setTextSafe(form, `Perk${index + 1}`, label);
  });

  // Flaws (up to 5 slots)
  const flaws = (hero.flaws ?? []).slice(0, MAX_FLAW_SLOTS);
  flaws.forEach((flaw, index) => {
    const localizedName = getLocalizedName("flaws", flaw.name, locale);
    const label = flaw.notes?.trim()
      ? `${localizedName} (${flaw.notes.trim()})`
      : localizedName;
    setTextSafe(form, `Flaw${index + 1}`, label);
  });

  // Gear (up to 5 slots)
  const gear = (hero.gear ?? []).slice(0, MAX_GEAR_SLOTS);
  gear.forEach((item, index) => {
    const label = item.description?.trim()
      ? `${item.name} — ${item.description.trim()}`
      : item.name;
    setTextSafe(form, `Gear${index + 1}`, label);
  });

  return pdfDoc.save();
}

export function buildHeroPdfFilename(hero: IHero): string {
  const baseName = (hero.alias || hero.name || "hero")
    .trim()
    .replace(/[^a-zA-Z0-9_-]+/g, "_")
    .replace(/^_+|_+$/g, "");
  return `${baseName || "hero"}_sheet.pdf`;
}

export async function downloadHeroSheetPdf(
  templateUrl: string,
  hero: IHero,
  budget: BudgetType,
  locale: Locale,
): Promise<void> {
  const response = await fetch(templateUrl);
  if (!response.ok) {
    throw new Error(`Failed to load PDF template (${response.status})`);
  }
  const templateBytes = await response.arrayBuffer();
  const filledBytes = await fillHeroSheetPdf(templateBytes, hero, budget, locale);

  const blob = new Blob([filledBytes as BlobPart], { type: "application/pdf" });
  const blobUrl = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = blobUrl;
  link.download = buildHeroPdfFilename(hero);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(blobUrl);
}
