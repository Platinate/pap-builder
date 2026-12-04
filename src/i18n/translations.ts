import { AbilityKey, TalentKey } from "../constants";
import { PowerSource } from "../models/power";

export type Locale = "en" | "fr";

export interface TranslationDictionary {
  appTitle: string;
  heroSummary: string;
  powerLevelLabel: string;
  heroPoints: string;
  hpShort: string;
  cap: string;
  left: string;
  over: string;
  maxRank: (limit: number) => string;
  trimmedNotice: (limit: number, fields: string) => string;
  back: string;
  next: string;
  complete: string;
  generatingPdf: string;
  pdfError: string;
  remove: string;
  none: string;
  notSelected: string;
  derived: {
    edge: string;
    health: string;
    resolve: string;
  };
  steps: {
    abilities: string;
    talents: string;
    powers: string;
    perks: string;
    flaws: string;
    motivations: string;
    gears: string;
    finalization: string;
  };
  budgets: Record<string, string>;
  abilities: Record<AbilityKey, string>;
  talents: Record<TalentKey, string>;
  sources: Record<PowerSource, string>;
  powers: {
    searchLabel: string;
    addButton: string;
    empty: string;
    flatSuffix: string;
    perRankSuffix: string;
    basePrefix: string;
    totalPrefix: string;
    sourceLabel: string;
    purchasedRankLabel: string;
    rankHelper: (max: number, cap: number) => string;
    flatCostText: (cost: number) => string;
    prosAndConsLabel: string;
    addModifierLabel: string;
    addModifierButton: string;
    modifierCostLabel: string;
    proTag: string;
    conTag: string;
    perRankReductionTag: string;
  };
  perks: {
    searchLabel: string;
    addButton: string;
    empty: string;
    hpSpentLabel: string;
    notesLabel: string;
  };
  flaws: {
    infoBanner: (current: number, max: number) => string;
    searchLabel: string;
    addButton: string;
    empty: string;
    startingResolveBonus: (bonus: number) => string;
    notesLabel: string;
  };
  motivations: {
    selectLabel: string;
    placeholder: string;
    empty: string;
  };
  gears: {
    nameLabel: string;
    costLabel: string;
    descriptionLabel: string;
    addButton: string;
    empty: string;
    mundane: string;
  };
  finalization: {
    nameLabel: string;
    aliasLabel: string;
    teamLabel: string;
    originLabel: string;
    descriptionLabel: string;
    connectionsLabel: string;
    quoteLabel: string;
  };
  summary: {
    powers: string;
    perks: string;
    flaws: string;
    motivation: string;
    gear: string;
    abilitiesChart: string;
    talentsChart: string;
    resolveChip: (bonus: number) => string;
  };
}

export const translations: Record<Locale, TranslationDictionary> = {
  en: {
    appTitle: "PAP Character Builder",
    heroSummary: "Hero Summary",
    powerLevelLabel: "Power Level / Budget",
    heroPoints: "Hero Points",
    hpShort: "HP",
    cap: "Cap",
    left: "left",
    over: "over",
    maxRank: (limit) => `Max rank: ${limit}d`,
    trimmedNotice: (limit, fields) => `Trimmed to ${limit}d cap: ${fields}.`,
    back: "Back",
    next: "Next",
    complete: "Finish & Download PDF",
    generatingPdf: "Generating PDF...",
    pdfError: "Unable to generate the PDF sheet. Please try again.",
    remove: "Remove",
    none: "None",
    notSelected: "Not selected",
    derived: {
      edge: "EDGE",
      health: "HEALTH",
      resolve: "RESOLVE",
    },
    steps: {
      abilities: "Abilities",
      talents: "Talents",
      powers: "Powers",
      perks: "Perks",
      flaws: "Flaws",
      motivations: "Motivations",
      gears: "Gears",
      finalization: "Finalization",
    },
    budgets: {
      "Street Level": "Street Level",
      "Low Level": "Low Level",
      Standard: "Standard",
      "High Level": "High Level",
      Legendary: "Legendary",
      Iconic: "Iconic",
    },
    abilities: {
      agility: "Agility",
      intellect: "Intellect",
      might: "Might",
      perception: "Perception",
      toughness: "Toughness",
      willpower: "Willpower",
    },
    talents: {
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
    },
    sources: {
      innate: "Innate",
      magic: "Magic",
      psychic: "Psychic",
      super: "Super",
      tech: "Tech",
      trained: "Trained",
    },
    powers: {
      searchLabel: "Search & select a Power",
      addButton: "Add Power",
      empty: "No powers added yet. Use the search bar above to add superpowers.",
      flatSuffix: "HP flat",
      perRankSuffix: "HP/rank",
      basePrefix: "Base",
      totalPrefix: "Total",
      sourceLabel: "Source",
      purchasedRankLabel: "Purchased Rank",
      rankHelper: (max, cap) => `Max: ${max}d (cap ${cap}d)`,
      flatCostText: (cost) => `Flat-cost power (${cost} HP)`,
      prosAndConsLabel: "Pros & Cons",
      addModifierLabel: "Add a Pro or Con",
      addModifierButton: "Add",
      modifierCostLabel: "Cost",
      proTag: "PRO",
      conTag: "CON",
      perRankReductionTag: "-1/rank",
    },
    perks: {
      searchLabel: "Search & select a Perk",
      addButton: "Add Perk",
      empty:
        "No perks selected yet. Perks represent contacts, wealth, bases, or social advantages.",
      hpSpentLabel: "Hero Points Spent",
      notesLabel: "Details / Notes",
    },
    flaws: {
      infoBanner: (current, max) =>
        `Starting Heroes must pick at least 1 Flaw and may have up to ${max} Flaws (${current} / ${max} selected).`,
      searchLabel: "Search & select a Flaw",
      addButton: "Add Flaw",
      empty: "No flaws selected yet.",
      startingResolveBonus: (bonus) => `+${bonus} Starting Resolve`,
      notesLabel: "Specifics / Trigger",
    },
    motivations: {
      selectLabel: "Motivation",
      placeholder: "Select a Motivation",
      empty:
        "Choose the underlying reason your Hero puts on a mask and fights for others.",
    },
    gears: {
      nameLabel: "Gear Name",
      costLabel: "Cost (HP)",
      descriptionLabel: "Description",
      addButton: "Add Gear",
      empty:
        "No gear added yet. Mundane gear costs 0 HP; custom gear or gadgets can specify a Hero Point cost.",
      mundane: "Mundane",
    },
    finalization: {
      nameLabel: "Civilian Name",
      aliasLabel: "Hero Alias",
      teamLabel: "Team",
      originLabel: "Origin",
      descriptionLabel: "Description",
      connectionsLabel: "Connections",
      quoteLabel: "Quote",
    },
    summary: {
      powers: "Powers",
      perks: "Perks",
      flaws: "Flaws",
      motivation: "Motivation",
      gear: "Gear",
      abilitiesChart: "Abilities",
      talentsChart: "Talents",
      resolveChip: (bonus) => `+${bonus} Resolve`,
    },
  },
  fr: {
    appTitle: "Créateur de Personnage PAP",
    heroSummary: "Fiche de Héros",
    powerLevelLabel: "Niveau de puissance / Budget",
    heroPoints: "Points de Héros",
    hpShort: "PH",
    cap: "Limite",
    left: "restants",
    over: "en excès",
    maxRank: (limit) => `Rang max : ${limit}d`,
    trimmedNotice: (limit, fields) =>
      `Ajusté à la limite de ${limit}d : ${fields}.`,
    back: "Précédent",
    next: "Suivant",
    complete: "Terminer et télécharger le PDF",
    generatingPdf: "Génération du PDF...",
    pdfError: "Impossible de générer la fiche PDF. Veuillez réessayer.",
    remove: "Retirer",
    none: "Aucun",
    notSelected: "Non sélectionné",
    derived: {
      edge: "INITIATIVE",
      health: "SANTÉ",
      resolve: "DÉTERMINATION",
    },
    steps: {
      abilities: "Attributs",
      talents: "Talents",
      powers: "Pouvoirs",
      perks: "Avantages",
      flaws: "Défauts",
      motivations: "Motivations",
      gears: "Équipement",
      finalization: "Finalisation",
    },
    budgets: {
      "Street Level": "Niveau Urbain",
      "Low Level": "Niveau Faible",
      Standard: "Standard",
      "High Level": "Niveau Élevé",
      Legendary: "Légendaire",
      Iconic: "Iconique",
    },
    abilities: {
      agility: "Agilité",
      intellect: "Intellect",
      might: "Puissance",
      perception: "Perception",
      toughness: "Endurance",
      willpower: "Volonté",
    },
    talents: {
      academics: "Érudition",
      charm: "Charme",
      command: "Commandement",
      covert: "Discrétion",
      investigation: "Investigation",
      medicine: "Médecine",
      professional: "Professionnel",
      science: "Sciences",
      streetwise: "Rue",
      survival: "Survie",
      technology: "Technologie",
      vehicles: "Véhicules",
    },
    sources: {
      innate: "Inné",
      magic: "Magie",
      psychic: "Psychique",
      super: "Super",
      tech: "Tech",
      trained: "Entraîné",
    },
    powers: {
      searchLabel: "Rechercher et choisir un Pouvoir",
      addButton: "Ajouter",
      empty:
        "Aucun pouvoir ajouté. Utilisez la barre de recherche ci-dessus pour ajouter des super-pouvoirs.",
      flatSuffix: "PH fixe",
      perRankSuffix: "PH/rang",
      basePrefix: "Base",
      totalPrefix: "Total",
      sourceLabel: "Source",
      purchasedRankLabel: "Rang acheté",
      rankHelper: (max, cap) => `Max : ${max}d (limite ${cap}d)`,
      flatCostText: (cost) => `Pouvoir à coût fixe (${cost} PH)`,
      prosAndConsLabel: "Atouts & Handicaps",
      addModifierLabel: "Ajouter un Atout ou Handicap",
      addModifierButton: "Ajouter",
      modifierCostLabel: "Coût",
      proTag: "ATOUT",
      conTag: "HANDICAP",
      perRankReductionTag: "-1/rang",
    },
    perks: {
      searchLabel: "Rechercher et choisir un Avantage",
      addButton: "Ajouter",
      empty:
        "Aucun avantage sélectionné. Les avantages représentent les contacts, la richesse, les bases ou privilèges sociaux.",
      hpSpentLabel: "Points de Héros dépensés",
      notesLabel: "Détails / Notes",
    },
    flaws: {
      infoBanner: (current, max) =>
        `Un Héros débutant doit choisir au moins 1 Défaut et peut en avoir jusqu'à ${max} (${current} / ${max} sélectionné(s)).`,
      searchLabel: "Rechercher et choisir un Défaut",
      addButton: "Ajouter",
      empty: "Aucun défaut sélectionné.",
      startingResolveBonus: (bonus) => `+${bonus} Détermination initiale`,
      notesLabel: "Précisions / Déclencheur",
    },
    motivations: {
      selectLabel: "Motivation",
      placeholder: "Choisir une Motivation",
      empty:
        "Choisissez la raison profonde qui pousse votre Héros à enfiler un masque et défendre les autres.",
    },
    gears: {
      nameLabel: "Nom de l'équipement",
      costLabel: "Coût (PH)",
      descriptionLabel: "Description",
      addButton: "Ajouter",
      empty:
        "Aucun équipement ajouté. L'équipement courant coûte 0 PH ; les gadgets spéciaux peuvent indiquer un coût en Points de Héros.",
      mundane: "Courant",
    },
    finalization: {
      nameLabel: "Nom civil",
      aliasLabel: "Nom de héros (Alias)",
      teamLabel: "Équipe",
      originLabel: "Origine",
      descriptionLabel: "Description",
      connectionsLabel: "Relations / Connexions",
      quoteLabel: "Citation",
    },
    summary: {
      powers: "Pouvoirs",
      perks: "Avantages",
      flaws: "Défauts",
      motivation: "Motivation",
      gear: "Équipement",
      abilitiesChart: "Attributs",
      talentsChart: "Talents",
      resolveChip: (bonus) => `+${bonus} Détermination`,
    },
  },
};
