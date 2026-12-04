import flawsFr from "../data/fr/flaws.fr.json";
import motivationsFr from "../data/fr/motivations.fr.json";
import perksFr from "../data/fr/perks.fr.json";
import powerSpecificProsConsFr from "../data/fr/powerSpecificProsCons.fr.json";
import powersFr from "../data/fr/powers.fr.json";
import prosConsFr from "../data/fr/prosCons.fr.json";
import { Locale } from "./translations";

export type DataCategory =
  | "powers"
  | "perks"
  | "flaws"
  | "motivations"
  | "prosCons";

export interface LocalizedText {
  name: string;
  description: string;
}

const FR_MAPS: Record<DataCategory, Record<string, LocalizedText>> = {
  powers: powersFr as Record<string, LocalizedText>,
  perks: perksFr as Record<string, LocalizedText>,
  flaws: flawsFr as Record<string, LocalizedText>,
  motivations: motivationsFr as Record<string, LocalizedText>,
  prosCons: prosConsFr as Record<string, LocalizedText>,
};

export function getLocalizedEntry(
  category: DataCategory,
  enName: string,
  enDescription: string,
  locale: Locale,
): LocalizedText {
  if (locale === "fr") {
    const match = FR_MAPS[category][enName];
    if (match) {
      return match;
    }
  }
  return { name: enName, description: enDescription };
}

const POWER_SPECIFIC_FR_MAP = powerSpecificProsConsFr as Record<
  string,
  LocalizedText
>;

export function getLocalizedName(
  category: DataCategory,
  enName: string,
  locale: Locale,
): string {
  if (locale === "fr") {
    return FR_MAPS[category][enName]?.name ?? enName;
  }
  return enName;
}

export function getLocalizedModifier(
  powerName: string,
  modName: string,
  enDescription: string,
  locale: Locale,
): LocalizedText {
  if (locale === "fr") {
    const specific = POWER_SPECIFIC_FR_MAP[`${powerName}::${modName}`];
    if (specific) return specific;
    const general = FR_MAPS.prosCons[modName];
    if (general) return general;
  }
  return { name: modName, description: enDescription };
}
