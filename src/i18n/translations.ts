import { AbilityKey, TalentKey } from "../constants";
import { PowerSource } from "../models/power";

export type Locale = "en" | "fr";

export interface TranslationDictionary {
  appTitle: string;
  appSubtitle: string;
  heroSummary: string;
  powerLevelLabel: string;
  randomizeButton: string;
  randomizeTooltip: string;
  heroPoints: string;
  hpShort: string;
  spent: (amount: number) => string;
  stepCounter: (current: number, total: number) => string;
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
    specificGroupLabel: string;
    generalGroupLabel: string;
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
  help: {
    budget: string;
    heroPoints: string;
    edge: string;
    health: string;
    resolve: string;
    prosAndCons: string;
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
  };
}

export const translations: Record<Locale, TranslationDictionary> = {
  en: {
    appTitle: "Prowlers & Paragons",
    appSubtitle: "Ultimate Edition · Character Builder",
    heroSummary: "Hero Summary",
    powerLevelLabel: "Power Level / Budget",
    randomizeButton: "Randomize",
    randomizeTooltip: "Fill all steps with a random hero fitting the current budget",
    heroPoints: "Hero Points",
    hpShort: "HP",
    spent: (amount) => `Spent: ${amount} HP`,
    stepCounter: (current, total) => `Step ${current} of ${total}`,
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
      specificGroupLabel: "Power-Specific Pros & Cons",
      generalGroupLabel: "General Pros & Cons",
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
    help: {
      budget:
        "Sets your starting Hero Points and maximum Trait Cap (Xd). Lowering the power level automatically trims any Ability, Talent, or Power rank exceeding the new cap.",
      heroPoints:
        "Total Hero Points spent across Abilities, Talents, Powers (including Pros & Cons), Perks, and custom Gear compared to your Power Level budget.",
      edge:
        "Edge = Perception + higher of Agility or Intellect. Determines your initiative order in combat.",
      health:
        "Health = average of Toughness + Might or Toughness + Willpower (whichever is higher, rounded up). Tracks how much damage you can take.",
      resolve:
        "Starting Resolve = (Trait Cap − highest Ability or combat Power rank) × 2, plus +1 for each Condition or Plot Hook Flaw. Spent to bend rules or trigger heroic stunts.",
      prosAndCons:
        "Pros cost extra Hero Points to enhance a Power; Cons save Hero Points by adding limits. No Power can cost less than 1 HP (or 0.5 HP/rank).",
      steps: {
        abilities:
          "Your 6 core physical and mental attributes (1 HP per rank, up to the Trait Cap). Ordinary humans have 2d in every Ability.",
        talents:
          "Your 12 learned skills and proficiencies (1 HP per rank, up to the Trait Cap). Talents never reduce your Starting Resolve.",
        powers:
          "Search and add superpowers (flat cost or per-rank). Choose each Power's Source, set its rank, and customize it with power-specific or general Pros & Cons.",
        perks:
          "Narrative and social advantages such as Contacts, Fame, Wealth, Headquarters, or Unique Vehicles. Some Perks let you choose how many Hero Points to invest.",
        flaws:
          "Starting Heroes must take at least 1 Flaw and up to 3. Standard Flaws earn Resolve when brought into play; Conditions and Plot Hooks grant +1 Starting Resolve.",
        motivations:
          "Select the core motivation explaining why your Hero puts on a mask and fights for others.",
        gears:
          "List mundane equipment (0 HP) or custom gear and gadgets with an optional Hero Point cost.",
        finalization:
          "Fill in your Hero's identity, team, origin, description, connections, and catchphrase. Click Finish & Download PDF to generate your pre-filled character sheet.",
      },
    },
  },
  fr: {
    appTitle: "Prowlers & Paragons",
    appSubtitle: "Ultimate Edition · Créateur de Personnage",
    heroSummary: "Fiche de Héros",
    powerLevelLabel: "Niveau de puissance / Budget",
    randomizeButton: "Aléatoire",
    randomizeTooltip: "Remplir toutes les étapes avec un héros aléatoire respectant le budget actuel",
    heroPoints: "Points de Héros",
    hpShort: "PH",
    spent: (amount) => `Dépensé : ${amount} PH`,
    stepCounter: (current, total) => `Étape ${current} sur ${total}`,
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
      specificGroupLabel: "Atouts & Handicaps spécifiques",
      generalGroupLabel: "Atouts & Handicaps généraux",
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
    help: {
      budget:
        "Définit vos Points de Héros de départ et la limite maximale de rang (Xd). Baisser le niveau de puissance ajuste automatiquement les traits dépassant la nouvelle limite.",
      heroPoints:
        "Total des Points de Héros dépensés en Attributs, Talents, Pouvoirs (Atouts/Handicaps inclus), Avantages et Équipement spécial par rapport au budget choisi.",
      edge:
        "Initiative = Perception + le plus élevé entre Agilité et Intellect. Détermine votre ordre d'action en combat.",
      health:
        "Santé = moyenne de Endurance + Puissance ou Endurance + Volonté (la plus élevée, arrondie au supérieur). Indique les dégâts encaissables.",
      resolve:
        "Détermination initiale = (Limite − rang le plus élevé d'Attribut ou de Pouvoir de combat) × 2, plus +1 par Défaut de type Condition ou Accroche. Permet d'influencer le destin en jeu.",
      prosAndCons:
        "Les Atouts coûtent des PH supplémentaires pour renforcer un Pouvoir ; les Handicaps économisent des PH en ajoutant des limites. Coût minimal : 1 PH (ou 0,5 PH/rang).",
      steps: {
        abilities:
          "Vos 6 caractéristiques physiques et mentales de base (1 PH par rang, jusqu'à la limite). Un humain ordinaire possède 2d dans chaque Attribut.",
        talents:
          "Vos 12 compétences apprises (1 PH par rang, jusqu'à la limite). Les Talents ne réduisent jamais votre Détermination initiale.",
        powers:
          "Recherchez et ajoutez vos super-pouvoirs (coût fixe ou par rang). Choisissez leur Source, leur rang et personnalisez-les avec des Atouts et Handicaps.",
        perks:
          "Avantages narratifs et sociaux : Contacts, Célébrité, Richesse, QG ou Véhicules uniques. Certains permettent de choisir librement le nombre de PH investis.",
        flaws:
          "Un Héros débutant doit choisir entre 1 et 3 Défauts. Les Défauts classiques rapportent de la Détermination en jeu ; les Conditions et Accroches offrent +1 Détermination initiale.",
        motivations:
          "Choisissez la motivation principale qui pousse votre Héros à agir pour le bien d'autrui.",
        gears:
          "Ajoutez votre équipement courant (0 PH) ou vos gadgets personnalisés avec un coût optionnel en Points de Héros.",
        finalization:
          "Renseignez l'identité, l'équipe, l'origine, la description, les relations et la citation de votre Héros, puis cliquez sur Terminer pour télécharger la fiche PDF remplie.",
      },
    },
  },
};
