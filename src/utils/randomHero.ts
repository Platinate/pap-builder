import {
  ABILITY_KEYS,
  AbilityKey,
  BudgetType,
  MAX_STARTING_FLAWS,
  POWER_SOURCES,
  TALENT_KEYS,
  TalentKey,
} from "../constants";
import flawsData from "../data/flaws.json";
import motivationsData from "../data/motivations.json";
import perksData from "../data/perks.json";
import powersData from "../data/powers.json";
import powerSpecificProsConsData from "../data/powerSpecificProsCons.json";
import prosConsData from "../data/prosCons.json";
import { Locale } from "../i18n/translations";
import IFlaw, { IFlawDefinition } from "../models/flaw";
import IGear from "../models/gear";
import IHero, { DEFAULT_HERO } from "../models/hero";
import IModifier, { IModifierDefinition } from "../models/modifier";
import IMotivation from "../models/motivation";
import IPerk, { IPerkDefinition } from "../models/perk";
import IPower, { IPowerDefinition, PowerSource } from "../models/power";
import {
  calculateBudgetSpent,
  calculateDerivedStats,
  getMaxPurchasedPowerRank,
} from "./heroCalculations";

const ALL_POWERS = powersData as IPowerDefinition[];
const ALL_PERKS = perksData as IPerkDefinition[];
const ALL_FLAWS = flawsData as IFlawDefinition[];
const ALL_MOTIVATIONS = motivationsData as IMotivation[];
const GENERAL_MODIFIERS = prosConsData as IModifierDefinition[];
const POWER_SPECIFIC_MODIFIERS = powerSpecificProsConsData as Record<
  string,
  IModifierDefinition[]
>;

const POWER_BY_NAME = new Map<string, IPowerDefinition>(
  ALL_POWERS.map((p) => [p.name, p]),
);

type ArchetypeId =
  | "vigilante"
  | "gadgeteer"
  | "powerhouse"
  | "speedster"
  | "elemental"
  | "psionic"
  | "mystic"
  | "shadow";

interface HeroArchetype {
  id: ArchetypeId;
  primaryAbilities: AbilityKey[];
  preferredTalents: TalentKey[];
  preferredSources: PowerSource[];
  signaturePowers: string[];
  preferredMotivations: string[];
  preferredPerks: string[];
  preferredFlaws: string[];
}

const ARCHETYPES: HeroArchetype[] = [
  {
    id: "vigilante",
    primaryAbilities: ["agility", "perception", "willpower"],
    preferredTalents: ["covert", "streetwise", "investigation", "vehicles", "survival"],
    preferredSources: ["trained", "tech"],
    signaturePowers: [
      "Martial Arts",
      "Swing Line",
      "Evasion",
      "Strike",
      "Danger Sense",
      "Blind Fighting",
      "Two-Fisted",
      "Super Senses",
      "Quick Change",
    ],
    preferredMotivations: ["Justice", "Responsibility", "Redemption"],
    preferredPerks: ["Contacts", "Hideout", "Base", "Well-Connected", "Fame"],
    preferredFlaws: ["Secret Identity", "Code", "Rival", "Enemy"],
  },
  {
    id: "gadgeteer",
    primaryAbilities: ["intellect", "toughness", "perception"],
    preferredTalents: ["technology", "science", "vehicles", "professional", "academics"],
    preferredSources: ["tech"],
    signaturePowers: [
      "Armor",
      "Blast",
      "Flight",
      "Force Field",
      "Communications",
      "Radar",
      "Machine Control",
      "Dazzle",
      "Ensnare",
      "Super Senses",
    ],
    preferredMotivations: ["Knowledge", "Responsibility", "Career"],
    preferredPerks: ["Wealth", "Base", "Contacts", "Vehicle", "Headquarters"],
    preferredFlaws: ["Secret Identity", "Rival", "Enemy", "Dependent"],
  },
  {
    id: "powerhouse",
    primaryAbilities: ["might", "toughness", "willpower"],
    preferredTalents: ["command", "streetwise", "survival", "professional"],
    preferredSources: ["super", "innate"],
    signaturePowers: [
      "Armor",
      "Hard to Kill",
      "Leaping",
      "Shockwave",
      "Growth",
      "Density",
      "Resistance",
      "Regeneration",
      "Strike",
      "Flight",
    ],
    preferredMotivations: ["Altruism", "Idealism", "Virtue", "Justice"],
    preferredPerks: ["Fame", "Contacts", "Authority", "Teamwork"],
    preferredFlaws: ["Code", "Enemy", "Distinctive", "Overconfident"],
  },
  {
    id: "speedster",
    primaryAbilities: ["agility", "perception", "intellect"],
    preferredTalents: ["streetwise", "covert", "vehicles", "science", "investigation"],
    preferredSources: ["super"],
    signaturePowers: [
      "Super Speed",
      "Running",
      "Lightning Reflexes",
      "Phasing",
      "Blink",
      "Spinning",
      "Evasion",
      "Quick Change",
      "Deflection",
    ],
    preferredMotivations: ["Adventure", "Altruism", "Trouble", "Responsibility"],
    preferredPerks: ["Fame", "Contacts", "Quick Change"],
    preferredFlaws: ["Secret Identity", "Impulsive", "Rival", "Dependent"],
  },
  {
    id: "elemental",
    primaryAbilities: ["agility", "willpower", "toughness"],
    preferredTalents: ["survival", "science", "academics", "streetwise"],
    preferredSources: ["super", "magic", "innate"],
    signaturePowers: [
      "Blast",
      "Elemental Control",
      "Flight",
      "Force Field",
      "Energy Absorption",
      "Aura",
      "Form (Energy Form)",
      "Dazzle",
      "Immunity",
    ],
    preferredMotivations: ["Nature", "Adventure", "Idealism", "Responsibility"],
    preferredPerks: ["Fame", "Contacts", "Hideout"],
    preferredFlaws: ["Distinctive", "Enemy", "Vulnerability", "Code"],
  },
  {
    id: "psionic",
    primaryAbilities: ["willpower", "intellect", "perception"],
    preferredTalents: ["investigation", "charm", "academics", "medicine", "command"],
    preferredSources: ["psychic"],
    signaturePowers: [
      "Telepathy",
      "Telekinesis",
      "Mind Blast",
      "Psi-Screen",
      "Illusions",
      "Clairvoyance",
      "Precognition",
      "Emotion Control",
      "Cloud Minds",
      "Force Field",
    ],
    preferredMotivations: ["Knowledge", "Justice", "Redemption", "Responsibility"],
    preferredPerks: ["Contacts", "Authority", "Wealth"],
    preferredFlaws: ["Secret Identity", "Enemy", "Haunted", "Rival"],
  },
  {
    id: "mystic",
    primaryAbilities: ["willpower", "intellect", "perception"],
    preferredTalents: ["academics", "investigation", "medicine", "charm", "survival"],
    preferredSources: ["magic"],
    signaturePowers: [
      "Blast",
      "Force Field",
      "Astral Projection",
      "Banish",
      "Dispel",
      "Dimensional Travel",
      "Summoning",
      "Healing",
      "Speak with Dead",
      "Attuned",
      "Flight",
    ],
    preferredMotivations: ["Devotion", "Knowledge", "Virtue", "Responsibility"],
    preferredPerks: ["Base", "Contacts", "Hideout", "Artifact"],
    preferredFlaws: ["Code", "Enemy", "Weirdness Magnet", "Secret Identity"],
  },
  {
    id: "shadow",
    primaryAbilities: ["agility", "perception", "willpower"],
    preferredTalents: ["covert", "streetwise", "charm", "investigation", "survival"],
    preferredSources: ["super", "magic", "innate"],
    signaturePowers: [
      "Darkness",
      "Invisibility",
      "Blending",
      "Phasing",
      "Teleportation",
      "Transformation (Shapeshifting)",
      "Master of Disguise",
      "Wall-Crawling",
      "Vanish",
      "Strike",
    ],
    preferredMotivations: ["Redemption", "Justice", "Trouble", "Adventure"],
    preferredPerks: ["Contacts", "Hideout", "Alternate Identity"],
    preferredFlaws: ["Secret Identity", "Enemy", "Rival", "Outsider"],
  },
];

interface LocaleLorePool {
  aliasPrefixes: Record<ArchetypeId, string[]>;
  aliasSuffixes: Record<ArchetypeId, string[]>;
  firstNames: string[];
  lastNames: string[];
  teams: {
    street: string[];
    standard: string[];
    cosmic: string[];
  };
  districts: string[];
  landmarks: string[];
  factions: string[];
  cosmicEntities: string[];
  origins: Record<ArchetypeId, string[]>;
  descriptions: Record<ArchetypeId, string[]>;
  connections: {
    street: string[];
    standard: string[];
    cosmic: string[];
  };
  quotes: Record<ArchetypeId, string[]>;
  gearByArchetype: Record<ArchetypeId, IGear[]>;
}

const LORE_POOLS: Record<Locale, LocaleLorePool> = {
  en: {
    aliasPrefixes: {
      vigilante: ["Bricksville", "Night", "Crimson", "Shadow", "Iron", "Obsidian"],
      gadgeteer: ["Aegis", "Vector", "Chrome", "Volt", "Apex", "Cobalt"],
      powerhouse: ["Titan", "Granite", "Solar", "Bastion", "Atlas", "Iron"],
      speedster: ["Velocity", "Flashpoint", "Quicksilver", "Streak", "Pulse", "Bolt"],
      elemental: ["Ember", "Tempest", "Storm", "Nova", "Frost", "Radiant"],
      psionic: ["Mind", "Astral", "Oracle", "Psyche", "Echo", "Synapse"],
      mystic: ["Arcane", "Rune", "Twilight", "Ebon", "Sable", "Astral"],
      shadow: ["Penumbra", "Umbra", "Phantom", "Velvet", "Mirage", "Dusk"],
    },
    aliasSuffixes: {
      vigilante: ["Kestrel", "Warden", "Rook", "Hound", "Vigil", "Falcon"],
      gadgeteer: ["Sentinel", "Gear", "Circuit", "Drone", "Vanguard", "Forge"],
      powerhouse: ["Colossus", "Hammer", "Goliath", "Bulwark", "Paragon", "Crusher"],
      speedster: ["Comet", "Runner", "Blur", "Zephyr", "Dash", "Spark"],
      elemental: ["Flare", "Vortex", "Surge", "Pyre", "Gale", "Prism"],
      psionic: ["Seer", "Weaver", "Savant", "Cipher", "Specter", "Whisper"],
      mystic: ["Magus", "Cantrip", "Scribe", "Wraith", "Hex", "Covenant"],
      shadow: ["Wraith", "Fox", "Silhouette", "Shade", "Stalker", "Veil"],
    },
    firstNames: [
      "Elena",
      "Marcus",
      "Sora",
      "Devon",
      "Nadia",
      "Julian",
      "Clara",
      "Tariq",
      "Maya",
      "Owen",
      "Dante",
      "Valerie",
      "Kenji",
      "Amara",
    ],
    lastNames: [
      "Vance",
      "Mercer",
      "Kowalski",
      "Sterling",
      "Reyes",
      "Okafor",
      "Chen",
      "Sato",
      "Delgado",
      "Brooks",
      "Hawthorne",
      "Kattan",
      "Stone",
      "Moretti",
    ],
    teams: {
      street: [
        "Bricksville Watch",
        "Solo Vigilante",
        "Downtown Nightshift",
        "The Harbor Irregulars",
      ],
      standard: [
        "AEGIS Field Liaison",
        "Pinnacle City Defenders",
        "Parkview Vanguard",
        "The Midnight Society (Informant)",
        "Solo Hero",
      ],
      cosmic: [
        "AEGIS Omega Division",
        "Defenders of Pinnacle City",
        "Atlantean Envoy",
        "Wardens of the Astral Plane",
        "Galactic Watch",
      ],
    },
    districts: [
      "Bricksville",
      "Downtown Pinnacle City",
      "Parkview",
      "the Financial District",
      "the Pinnacle City waterfront",
    ],
    landmarks: [
      "Pinnacle City University",
      "the Pinnacle City Museum of Natural History",
      "Mistmantle Estate",
      "the tenements of Bricksville",
      "the penthouses of Parkview",
    ],
    factions: [
      "AEGIS",
      "The Black Lotus",
      "The Briefcase Boyz",
      "The Enterprise",
      "The House of Long Shadows",
      "The Midnight Society",
      "The Penumbra",
      "The Root Directorate",
      "Umbra",
    ],
    cosmicEntities: ["The Continuum", "The Outer Dark", "The Trickster"],
    origins: {
      vigilante: [
        "Grew up in the tenements of Bricksville and swore to push back the Briefcase Boyz and street syndicates.",
        "Former Pinnacle City precinct investigator who took to the rooftops after The Enterprise buried a key case.",
        "Trained by a renegade mentor who broke away from the Black Lotus in Downtown Pinnacle City.",
      ],
      gadgeteer: [
        "Designed an experimental exosuit at Pinnacle City University before rogue tech thieves raided the lab.",
        "Former AEGIS quartermaster who salvaged decommissioned prototypes to patrol Parkview and Downtown.",
        "Reverse-engineered alien alloys recovered from an incident near the Pinnacle City Museum of Natural History.",
      ],
      powerhouse: [
        "Exposed to unstable energy during a containment breach beneath Downtown Pinnacle City.",
        "Descended from an ancient Atlantean bloodline that surfaced to protect Pinnacle City from looming threats.",
        "Survived a Root Directorate enhancement experiment and escaped to become a living shield for the city.",
      ],
      speedster: [
        "Struck by a chronal lightning arc during a late-night physics trial at Pinnacle City University.",
        "Touched by a passing ripple from The Continuum, accelerating their metabolism beyond human limits.",
        "Gained hyper-kinetic reflexes after intercepting an unstable courier package for The Penumbra.",
      ],
      elemental: [
        "Bonded with a primordial relic during a storm over the Pinnacle City Museum of Natural History.",
        "Awakened elemental mastery after a toxic spill near the Bricksville docks triggered dormant super-genes.",
        "Channelled cosmic radiation left behind by a Galactic Hegemony scout vessel in upper orbit.",
      ],
      psionic: [
        "Manifested telepathic powers during a Mirrorverse incursion in Downtown Pinnacle City.",
        "Escaped a secret psychic conditioning cell run by Umbra and now hunts their hidden operatives.",
        "Expanded their mind through forbidden research archives hidden inside Pinnacle City University.",
      ],
      mystic: [
        "Inherited a warded grimoire connected to Mistmantle Estate and the hidden wards of Pinnacle City.",
        "Trained on the fringes of the Midnight Society before choosing to defend mortals from the Outer Dark.",
        "Marked by an ancient artifact in the Pinnacle City Museum of Natural History, granting command over arcane force.",
      ],
      shadow: [
        "Caught in a rift between Pinnacle City and the Astral Plane, emerging half-bound to living shadow.",
        "Defected from the House of Long Shadows and now turns their stealth arts against Pinnacle City's underworld.",
        "Altered by a Mirrorverse anomaly in Parkview, able to slip unseen through light and solid walls.",
      ],
    },
    descriptions: {
      vigilante: [
        "Wears matte charcoal kevlar stitched for silent rooftop drops across Bricksville, with a weathered cloak.",
        "Compact, athletic build in reinforced street gear with glowing optics and twin utility holsters.",
      ],
      gadgeteer: [
        "Clad in sleek segmented composite plating with glowing telemetry conduits and a retractable visor.",
        "Sports a high-tech tactical harness, wrist-mounted micro-projectors, and a custom diagnostic HUD.",
      ],
      powerhouse: [
        "Imposing silhouette in a reinforced heraldic suit built to withstand heavy impacts across Downtown.",
        "Broad-shouldered guardian radiating steady kinetic force, wearing battle-scarred alloy bracers.",
      ],
      speedster: [
        "Streamlined aerodynamic suit with luminous friction-damping seams that trail bright afterimages.",
        "Lean runner in lightweight high-visibility hero gear with tinted wind-shield goggles.",
      ],
      elemental: [
        "Surrounded by a faint shimmering halo of harnessed energy, dressed in an insulated containment mantle.",
        "Vibrant, high-contrast costume woven to channel intense elemental surges without tearing.",
      ],
      psionic: [
        "Poised figure in a tailored dark coat and minimalist circlet that hums softly with telepathic focus.",
        "Calm, piercing gaze framed by a high-collared uniform accented with subtle geometric sigils.",
      ],
      mystic: [
        "Draped in an asymmetrical cloak lined with faint glowing wards and an antique amulet at the collar.",
        "Blends modern Parkview attire with etched mystic talismans and a crackling arcane focus.",
      ],
      shadow: [
        "Wrapped in shifting dark fabric that drinks ambient streetlight until only glowing eyes remain.",
        "Fluid, quiet presence in a midnight-toned bodysuit designed to vanish into alleys and skylights.",
      ],
    },
    connections: {
      street: [
        "Has informants in Bricksville and a tense rivalry with the Briefcase Boyz.",
        "Works off the record with a Downtown Pinnacle City detective while dodging The Enterprise.",
        "Keeps a safe house near the waterfront and trades intel on the Black Lotus.",
      ],
      standard: [
        "Maintains a cautious alliance with AEGIS while investigating The Penumbra's operations in Parkview.",
        "Consults with researchers at Pinnacle City University and tracks relics at the Museum of Natural History.",
        "On the radar of the House of Long Shadows and occasionally exchanges favors with the Midnight Society.",
      ],
      cosmic: [
        "Monitored closely by AEGIS and respected by envoys of Atlantis and Lemuria.",
        "Has crossed paths with agents of the Galactic Hegemony and sensed ripples from The Continuum.",
        "Stands as a bulwark against incursions from the Mirrorverse, the Astral Plane, and the Outer Dark.",
      ],
    },
    quotes: {
      vigilante: [
        "Bricksville doesn't need another speech—it needs someone on the rooftops.",
        "The city sleeps because we don't.",
      ],
      gadgeteer: [
        "Give me ten seconds and a soldering iron, and I'll crack your force field.",
        "You brought firepower. I brought superior engineering.",
      ],
      powerhouse: [
        "Stand behind me. Nothing gets through.",
        "If you want Pinnacle City, you have to go through me first.",
      ],
      speedster: [
        "Blink once and you've already missed the arrest.",
        "I'm already three blocks ahead of your backup plan.",
      ],
      elemental: [
        "Feel the pressure drop? That's your cue to surrender.",
        "Power isn't a privilege—it's a storm you have to steer.",
      ],
      psionic: [
        "I knew what you were going to try before you reached for the trigger.",
        "Clear your mind. The noise only helps them.",
      ],
      mystic: [
        "The wards of Pinnacle City hold tonight—by my hand if necessary.",
        "Some doors between worlds were sealed for a reason.",
      ],
      shadow: [
        "You looked at the skyline. You forgot to check your own shadow.",
        "In the dark, every advantage belongs to me.",
      ],
    },
    gearByArchetype: {
      vigilante: [
        {
          name: "Bricksville Grapple Line",
          description: "High-tensile wrist cable tuned for rooftop pursuits.",
          cost: 1,
        },
        {
          name: "Encrypted Police Scanner",
          description: "Compact earpiece synced to Pinnacle City dispatch channels.",
          cost: 0,
        },
        {
          name: "Reinforced Kevlar Weave",
          description: "Concealed ballistic lining for street-level brawls.",
          cost: 2,
        },
      ],
      gadgeteer: [
        {
          name: "Multi-Spectrum HUD Visor",
          description: "Thermal, EM, and structural analysis display.",
          cost: 1,
        },
        {
          name: "Micro-Drone Recon Pod",
          description: "Palm-sized surveillance drone with encrypted uplink.",
          cost: 1,
        },
        {
          name: "Portable Diagnostic Rig",
          description: "Field toolkit for bypassing locks and electronics.",
          cost: 0,
        },
      ],
      powerhouse: [
        {
          name: "AEGIS Priority Beacon",
          description: "Hardened emergency transponder linked to Pinnacle City response.",
          cost: 0,
        },
        {
          name: "Reinforced Containment Cuffs",
          description: "High-tensile restraints built for super-strong foes.",
          cost: 1,
        },
      ],
      speedster: [
        {
          name: "Friction-Proof Aero Suit",
          description: "Heat-resistant weave built for supersonic sprints.",
          cost: 1,
        },
        {
          name: "High-Speed Commlink",
          description: "Time-compressed radio earpiece for real-time team comms.",
          cost: 0,
        },
      ],
      elemental: [
        {
          name: "Insulated Containment Suit",
          description: "Stabilizes ambient energy discharges around allies.",
          cost: 1,
        },
        {
          name: "Emergency Flare Beacon",
          description: "Compact signaling device for civilian evacuations.",
          cost: 0,
        },
      ],
      psionic: [
        {
          name: "Psi-Focus Circlet",
          description: "Calibrated alloy band that steadies mental concentration.",
          cost: 1,
        },
        {
          name: "Covert Earpiece",
          description: "Encrypted backup channel when telepathy is jammed.",
          cost: 0,
        },
      ],
      mystic: [
        {
          name: "Warded Arcane Focus",
          description: "Engraved talisman attuned to Pinnacle City's ley lines.",
          cost: 1,
        },
        {
          name: "Pocket Grimoire",
          description: "Field notes on Midnight Society rites and Outer Dark lore.",
          cost: 0,
        },
      ],
      shadow: [
        {
          name: "Smoke & Flash Micro-Charges",
          description: "Non-lethal distraction capsules for rapid exits.",
          cost: 1,
        },
        {
          name: "Night-Vision Contact Lenses",
          description: "Low-light optics for unlit alleys and rooftops.",
          cost: 0,
        },
      ],
    },
  },
  fr: {
    aliasPrefixes: {
      vigilante: ["Ombre", "Nuit", "Écarlate", "Acier", "Obsidienne", "Veille"],
      gadgeteer: ["Égide", "Vecteur", "Chrome", "Volt", "Apex", "Cobalt"],
      powerhouse: ["Titan", "Granit", "Solaire", "Bastion", "Atlas", "Colosse"],
      speedster: ["Vélocité", "Éclair", "Vif-Argent", "Comète", "Impulsion", "Flèche"],
      elemental: ["Braise", "Tempête", "Orage", "Nova", "Givre", "Prisme"],
      psionic: ["Esprit", "Astral", "Oracle", "Psyché", "Écho", "Synapse"],
      mystic: ["Arcane", "Rune", "Crépuscule", "Ébène", "Sable", "Voile"],
      shadow: ["Pénombre", "Umbra", "Fantôme", "Velours", "Mirage", "Spectre"],
    },
    aliasSuffixes: {
      vigilante: ["Faucon", "Gardien", "Corbeau", "Limier", "Veilleur", "Lame"],
      gadgeteer: ["Sentinelle", "Circuit", "Drone", "Avant-Garde", "Forge", "Méca"],
      powerhouse: ["Marteau", "Rempart", "Parangon", "Bélier", "Goliath", "Force"],
      speedster: ["Éclair", "Coureur", "Zéphyr", "Étincelle", "Sillage", "Foudre"],
      elemental: ["Flamme", "Vortex", "Déferlante", "Rafale", "Foyer", "Aurore"],
      psionic: ["Voyant", "Tisseur", "Savant", "Chiffre", "Murmure", "Regard"],
      mystic: ["Mage", "Scribe", "Sortilège", "Pacte", "Gardien", "Sceau"],
      shadow: ["Renard", "Silhouette", "Spectre", "Traqueur", "Voile", "Ombre"],
    },
    firstNames: [
      "Camille",
      "Lucas",
      "Inès",
      "Théo",
      "Nadia",
      "Julien",
      "Claire",
      "Mehdi",
      "Léa",
      "Antoine",
      "Dante",
      "Valérie",
      "Kenji",
      "Amara",
    ],
    lastNames: [
      "Moreau",
      "Laurent",
      "Mercier",
      "Valois",
      "Reyes",
      "Okafor",
      "Delacroix",
      "Sato",
      "Vidal",
      "Chevalier",
      "Kattan",
      "Stone",
      "Moretti",
      "Vance",
    ],
    teams: {
      street: [
        "La Garde de Bricksville",
        "Justicier Solitaire",
        "Ronde de Downtown",
        "Les Irréguliers du Port",
      ],
      standard: [
        "Agent de liaison AEGIS",
        "Défenseurs de Pinnacle City",
        "Avant-Garde de Parkview",
        "Informateur de la Midnight Society",
        "Héros Solitaire",
      ],
      cosmic: [
        "Division Oméga d'AEGIS",
        "Protecteurs de Pinnacle City",
        "Émissaire d'Atlantis",
        "Gardiens du Plan Astral",
        "Sentinelles Galactiques",
      ],
    },
    districts: [
      "Bricksville",
      "Downtown Pinnacle City",
      "Parkview",
      "le Quartier Financier",
      "les docks de Pinnacle City",
    ],
    landmarks: [
      "l'Université de Pinnacle City",
      "le Muséum d'Histoire Naturelle de Pinnacle City",
      "le Domaine de Mistmantle",
      "les immeubles de Bricksville",
      "les tours de Parkview",
    ],
    factions: [
      "AEGIS",
      "Le Lotus Noir",
      "Les Briefcase Boyz",
      "L'Entreprise",
      "La Maison des Longues Ombres",
      "La Midnight Society",
      "La Pénombre",
      "Le Directoire Root",
      "Umbra",
    ],
    cosmicEntities: ["Le Continuum", "L'Outre-Ténèbres", "Le Trickster"],
    origins: {
      vigilante: [
        "A grandi dans les rues de Bricksville et s'est juré de repousser les Briefcase Boyz et la pègre locale.",
        "Ancien enquêteur de Pinnacle City passé sur les toits après que L'Entreprise a étouffé une affaire clé.",
        "Formé par un mentor renégat ayant fui le Lotus Noir au cœur de Downtown Pinnacle City.",
      ],
      gadgeteer: [
        "A conçu une exo-armure expérimentale à l'Université de Pinnacle City avant un raid de voleurs de haute technologie.",
        "Ancien technicien d'AEGIS ayant récupéré des prototypes déclassés pour patrouiller Parkview et Downtown.",
        "A rétro-conçu des alliages inconnus découverts près du Muséum d'Histoire Naturelle de Pinnacle City.",
      ],
      powerhouse: [
        "Exposé à une décharge énergétique instable sous les rues de Downtown Pinnacle City.",
        "Issu d'une ancienne lignée atlante remontée à la surface pour protéger Pinnacle City.",
        "Survivant d'une expérience d'amélioration du Directoire Root, évadé pour devenir le bouclier de la ville.",
      ],
      speedster: [
        "Frappé par un arc chronal lors d'un essai nocturne à l'Université de Pinnacle City.",
        "Effleuré par une onde du Continuum, accélérant son métabolisme au-delà des limites humaines.",
        "A développé des réflexes hyper-cinétiques en interceptant un colis instable de La Pénombre.",
      ],
      elemental: [
        "Lié à une relique primordiale lors d'un orage au-dessus du Muséum d'Histoire Naturelle de Pinnacle City.",
        "A éveillé ses pouvoirs élémentaires après un incident industriel près des docks de Bricksville.",
        "Canalise un rayonnement cosmique laissé par un éclaireur de l'Hégémonie Galactique.",
      ],
      psionic: [
        "A manifesté ses dons télépathiques lors d'une faille du Mirrorverse à Downtown Pinnacle City.",
        "Évadé d'un programme de conditionnement psychique d'Umbra, il traque désormais leurs agents cachés.",
        "A ouvert son esprit en étudiant des archives scellées à l'Université de Pinnacle City.",
      ],
      mystic: [
        "A hérité d'un grimoire lié au Domaine de Mistmantle et aux sceaux secrets de Pinnacle City.",
        "Formé en marge de la Midnight Society avant de choisir de défendre les mortels contre l'Outre-Ténèbres.",
        "Marqué par un artefact antique du Muséum d'Histoire Naturelle de Pinnacle City.",
      ],
      shadow: [
        "Pris dans une brèche entre Pinnacle City et le Plan Astral, revenu partiellement lié aux ombres.",
        "Déserteur de la Maison des Longues Ombres, retournant ses arts furtifs contre la pègre de Pinnacle City.",
        "Altéré par une anomalie du Mirrorverse à Parkview, capable de traverser la lumière et les murs.",
      ],
    },
    descriptions: {
      vigilante: [
        "Porte un kevlar anthracite conçu pour les descentes silencieuses sur les toits de Bricksville.",
        "Silhouette athlétique en équipement urbain renforcé avec optiques lumineuses et harnais tactique.",
      ],
      gadgeteer: [
        "Vêtu d'une armure composite segmentée aux conduits lumineux et d'une visière rétractable.",
        "Équipé d'un harnais haute technologie, de micro-projecteurs de poignet et d'un affichage tactique.",
      ],
      powerhouse: [
        "Carrure imposante dans un uniforme renforcé conçu pour encaisser les chocs en plein Downtown.",
        "Gardien aux épaules larges rayonnant d'énergie cinétique, portant des brassards d'alliage marqués par les combats.",
      ],
      speedster: [
        "Combinaison aérodynamique aux coutures lumineuses anti-friction laissant des rémanences derrière lui.",
        "Coureur élancé en tenue légère haute visibilité avec lunettes coupe-vent teintées.",
      ],
      elemental: [
        "Entouré d'un halo vibrant d'énergie maîtrisée, vêtu d'un manteau isolant conçu pour canaliser sa puissance.",
        "Costume contrasté tissé pour résister aux décharges élémentaires les plus intenses.",
      ],
      psionic: [
        "Allure posée dans un long manteau sombre et un diadème minimaliste qui vibre doucement.",
        "Regard perçant encadré par un uniforme à col haut orné de discrets motifs géométriques.",
      ],
      mystic: [
        "Drapé d'une cape asymétrique brodée de sceaux lumineux et portant une amulette ancienne.",
        "Allie tenue moderne de Parkview, talismans gravés et focaliseur arcanique crépitant.",
      ],
      shadow: [
        "Enveloppé d'un tissu mouvant qui absorbe la lumière des réverbères jusqu'à ne laisser voir que son regard.",
        "Présence fluide et silencieuse en combinaison nocturne pensée pour disparaître dans les ruelles.",
      ],
    },
    connections: {
      street: [
        "Dispose d'informateurs à Bricksville et entretient une rivalité tendue avec les Briefcase Boyz.",
        "Collabore officieusement avec un inspecteur de Downtown Pinnacle City tout en déjouant L'Entreprise.",
        "Maintient une planque près des docks et surveille les mouvements du Lotus Noir.",
      ],
      standard: [
        "Maintient une alliance prudente avec AEGIS tout en enquêtant sur La Pénombre à Parkview.",
        "Consulte des chercheurs de l'Université de Pinnacle City et suit les reliques du Muséum d'Histoire Naturelle.",
        "Dans le viseur de la Maison des Longues Ombres, échange parfois des faveurs avec la Midnight Society.",
      ],
      cosmic: [
        "Suivi de près par AEGIS et respecté par les émissaires d'Atlantis et de Lémurie.",
        "A déjà croisé la route d'agents de l'Hégémonie Galactique et perçu les remous du Continuum.",
        "Sert de rempart contre les incursions du Mirrorverse, du Plan Astral et de l'Outre-Ténèbres.",
      ],
    },
    quotes: {
      vigilante: [
        "Bricksville n'a pas besoin d'un autre discours, mais de quelqu'un sur les toits.",
        "La ville dort parce que nous veillons.",
      ],
      gadgeteer: [
        "Donnez-moi dix secondes et un fer à souder, je fais tomber votre champ de force.",
        "Vous avez la force brute. J'ai une meilleure ingénierie.",
      ],
      powerhouse: [
        "Restez derrière moi. Rien ne passe.",
        "Si vous voulez Pinnacle City, il faudra d'abord passer sur moi.",
      ],
      speedster: [
        "Clignez des yeux et vous aurez déjà raté votre arrestation.",
        "J'ai déjà trois rues d'avance sur votre plan de secours.",
      ],
      elemental: [
        "Vous sentez la pression chuter ? C'est le moment de vous rendre.",
        "Le pouvoir n'est pas un privilège, c'est un orage qu'il faut guider.",
      ],
      psionic: [
        "Je savais ce que vous alliez tenter avant même que vous ne bougiez la main.",
        "Calmez votre esprit. Le bruit ne sert qu'à eux.",
      ],
      mystic: [
        "Les sceaux de Pinnacle City tiendront cette nuit, de ma main s'il le faut.",
        "Certaines portes entre les mondes ont été fermées pour une bonne raison.",
      ],
      shadow: [
        "Vous avez surveillé les toits. Vous avez oublié votre propre ombre.",
        "Dans le noir, chaque avantage m'appartient.",
      ],
    },
    gearByArchetype: {
      vigilante: [
        {
          name: "Lance-Grappin de Bricksville",
          description: "Câble haute tension au poignet réglé pour les poursuites sur les toits.",
          cost: 1,
        },
        {
          name: "Scanner de Police Chiffré",
          description: "Oreillette compacte calée sur les fréquences de Pinnacle City.",
          cost: 0,
        },
        {
          name: "Tissage Kevlar Renforcé",
          description: "Doublure balistique discrète pour les affrontements urbains.",
          cost: 2,
        },
      ],
      gadgeteer: [
        {
          name: "Visière HUD Multi-Spectre",
          description: "Affichage thermique, électromagnétique et structurel.",
          cost: 1,
        },
        {
          name: "Micro-Drone de Reconnaissance",
          description: "Drone de poche à liaison chiffrée.",
          cost: 1,
        },
        {
          name: "Trousse de Diagnostic Portable",
          description: "Outils de terrain pour pirater serrures et systèmes électroniques.",
          cost: 0,
        },
      ],
      powerhouse: [
        {
          name: "Balise Prioritaire AEGIS",
          description: "Transpondeur durci relié aux équipes d'urgence de Pinnacle City.",
          cost: 0,
        },
        {
          name: "Menottes de Contention Renforcées",
          description: "Entraves haute résistance conçues pour les surhumains.",
          cost: 1,
        },
      ],
      speedster: [
        {
          name: "Combinaison Anti-Friction",
          description: "Tissu thermorésistant conçu pour les courses supersoniques.",
          cost: 1,
        },
        {
          name: "Communicateur Haute Vitesse",
          description: "Oreillette à compression temporelle pour communiquer en pleine course.",
          cost: 0,
        },
      ],
      elemental: [
        {
          name: "Combinaison de Contention Isolée",
          description: "Stabilise les décharges énergétiques autour des alliés.",
          cost: 1,
        },
        {
          name: "Balise de Détresse",
          description: "Dispositif compact de signalisation pour évacuer les civils.",
          cost: 0,
        },
      ],
      psionic: [
        {
          name: "Diadème de Focalisation Psi",
          description: "Bandeau calibré qui stabilise la concentration mentale.",
          cost: 1,
        },
        {
          name: "Oreillette Discrète",
          description: "Canal radio chiffré de secours en cas de brouillage psychique.",
          cost: 0,
        },
      ],
      mystic: [
        {
          name: "Focaliseur Arcanique Gravé",
          description: "Talisman accordé aux lignes telluriques de Pinnacle City.",
          cost: 1,
        },
        {
          name: "Grimoire de Poche",
          description: "Notes de terrain sur les rites de la Midnight Society et l'Outre-Ténèbres.",
          cost: 0,
        },
      ],
      shadow: [
        {
          name: "Micro-Charges Fumigènes et Flash",
          description: "Capsules non létales pour disparaître en un instant.",
          cost: 1,
        },
        {
          name: "Lentilles de Vision Nocturne",
          description: "Optiques basse luminosité pour les ruelles et les toits.",
          cost: 0,
        },
      ],
    },
  },
};

function randomInt(min: number, max: number, rng: () => number): number {
  if (max <= min) return min;
  return Math.floor(rng() * (max - min + 1)) + min;
}

function pickOne<T>(items: readonly T[], rng: () => number): T {
  return items[Math.floor(rng() * items.length)];
}

function shuffle<T>(items: readonly T[], rng: () => number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getTierBand(budget: BudgetType): "street" | "standard" | "cosmic" {
  if (budget.budget <= 100) return "street";
  if (budget.budget <= 150) return "standard";
  return "cosmic";
}

function pickArchetypeForBudget(
  budget: BudgetType,
  rng: () => number,
): HeroArchetype {
  const band = getTierBand(budget);
  if (band === "street" && rng() < 0.65) {
    const streetFriendly = ARCHETYPES.filter((a) =>
      ["vigilante", "gadgeteer", "shadow", "speedster"].includes(a.id),
    );
    return pickOne(streetFriendly, rng);
  }
  if (band === "cosmic" && rng() < 0.65) {
    const cosmicFriendly = ARCHETYPES.filter((a) =>
      ["powerhouse", "elemental", "mystic", "psionic", "speedster"].includes(
        a.id,
      ),
    );
    return pickOne(cosmicFriendly, rng);
  }
  return pickOne(ARCHETYPES, rng);
}

function tryAttachRandomModifier(
  power: IPower,
  hero: IHero,
  budgetLimit: number,
  rng: () => number,
): IPower {
  if (rng() > 0.5) return power;

  const specific = POWER_SPECIFIC_MODIFIERS[power.name] ?? [];
  const candidates = shuffle([...specific, ...GENERAL_MODIFIERS], rng);

  for (const def of candidates) {
    if (
      power.costType === "flat" &&
      (def.costMode === "per_rank_reduction" || def.costMode === "per_rank_delta")
    ) {
      continue;
    }

    const chosenCost = pickOne(def.costOptions, rng);
    const mod: IModifier = {
      name: def.name,
      kind: def.kind,
      cost: chosenCost,
      costMode: def.costMode,
    };

    const candidatePower: IPower = {
      ...power,
      modifiers: [...(power.modifiers ?? []), mod],
    };

    const candidateHero: IHero = {
      ...hero,
      powers: [...hero.powers, candidatePower],
    };

    if (calculateBudgetSpent(candidateHero) <= budgetLimit) {
      return candidatePower;
    }
  }

  return power;
}

export function generateRandomHero(
  budget: BudgetType,
  locale: Locale = "en",
  rng: () => number = Math.random,
): IHero {
  const pool = LORE_POOLS[locale] ?? LORE_POOLS.en;
  const archetype = pickArchetypeForBudget(budget, rng);
  const tierBand = getTierBand(budget);
  const maxRank = budget.limit;
  const maxBudget = budget.budget;

  const hero: IHero = {
    ...DEFAULT_HERO,
    powers: [],
    perks: [],
    flaws: [],
    gear: [],
  };

  // 1. Abilities (~20-26% of budget, weighted toward archetype primary abilities)
  const abilityCapBudget = Math.min(
    maxRank * ABILITY_KEYS.length,
    Math.max(
      ABILITY_KEYS.length * 2,
      Math.floor(maxBudget * (0.2 + rng() * 0.06)),
    ),
  );
  const maxTotalAbilityBudget = Math.floor(maxBudget * 0.3);
  for (const key of ABILITY_KEYS) {
    hero[key] = Math.min(2, maxRank);
  }
  let abilityPointsLeft = Math.max(0, abilityCapBudget - calculateBudgetSpent(hero));
  while (abilityPointsLeft > 0) {
    const eligiblePrimary = archetype.primaryAbilities.filter(
      (k) => hero[k] < maxRank,
    );
    const eligibleAll = ABILITY_KEYS.filter((k) => hero[k] < maxRank);
    if (eligibleAll.length === 0) break;

    const key =
      eligiblePrimary.length > 0 && rng() < 0.75
        ? pickOne(eligiblePrimary, rng)
        : pickOne(eligibleAll, rng);
    const maxAdd = Math.min(maxRank - hero[key], abilityPointsLeft, 2);
    const add = randomInt(1, maxAdd, rng);
    hero[key] += add;
    abilityPointsLeft -= add;
  }

  // 2. Talents (~14-20% of budget, weighted toward archetype talents)
  const talentTarget = Math.min(
    maxBudget - calculateBudgetSpent(hero),
    Math.floor(maxBudget * (0.14 + rng() * 0.06)),
  );
  const otherTalents = shuffle(
    TALENT_KEYS.filter((t) => !archetype.preferredTalents.includes(t)),
    rng,
  );
  const talentCount = randomInt(4, Math.min(7, TALENT_KEYS.length), rng);
  const chosenTalents = [
    ...shuffle(archetype.preferredTalents, rng).slice(
      0,
      Math.min(archetype.preferredTalents.length, talentCount - 1),
    ),
    ...otherTalents,
  ].slice(0, talentCount);

  let talentPointsLeft = talentTarget;
  for (const key of chosenTalents) {
    if (talentPointsLeft <= 0) break;
    hero[key] = 1;
    talentPointsLeft -= 1;
  }
  while (talentPointsLeft > 0) {
    const eligible = chosenTalents.filter((k) => hero[k] < maxRank);
    if (eligible.length === 0) break;
    const key = pickOne(eligible, rng);
    const maxAdd = Math.min(maxRank - hero[key], talentPointsLeft, 2);
    const add = randomInt(1, maxAdd, rng);
    hero[key] += add;
    talentPointsLeft -= add;
  }

  // 3. Powers (~42-55% of budget: 3-6 powers prioritized from archetype signature powers)
  const desiredPowers =
    tierBand === "street"
      ? randomInt(3, 5, rng)
      : tierBand === "standard"
        ? randomInt(4, 6, rng)
        : randomInt(5, 7, rng);

  const signatureDefs = shuffle(archetype.signaturePowers, rng)
    .map((name) => POWER_BY_NAME.get(name))
    .filter((def): def is IPowerDefinition => Boolean(def));
  const fallbackDefs = shuffle(
    ALL_POWERS.filter((p) => !archetype.signaturePowers.includes(p.name)),
    rng,
  );
  const powerCandidates = [...signatureDefs, ...fallbackDefs];

  const usedPowerNames = new Set<string>();
  const reserveForPerksAndGear = Math.min(10, Math.floor(maxBudget * 0.1));

  for (const def of powerCandidates) {
    if (hero.powers.length >= desiredPowers) break;
    if (!def.multipleBuy && usedPowerNames.has(def.name)) continue;

    const currentSpent = calculateBudgetSpent(hero);
    const availableForPowers = maxBudget - reserveForPerksAndGear - currentSpent;
    if (availableForPowers <= 0) break;

    const source =
      archetype.preferredSources.length > 0 && rng() < 0.85
        ? pickOne(archetype.preferredSources, rng)
        : pickOne(POWER_SOURCES, rng);

    if (def.costType === "flat") {
      const candidatePower: IPower = {
        ...def,
        source,
        rank: 0,
        modifiers: [],
      };
      const testHero: IHero = {
        ...hero,
        powers: [...hero.powers, candidatePower],
      };
      if (calculateBudgetSpent(testHero) <= maxBudget - reserveForPerksAndGear) {
        const withMod = tryAttachRandomModifier(
          candidatePower,
          hero,
          maxBudget - reserveForPerksAndGear,
          rng,
        );
        hero.powers.push(withMod);
        usedPowerNames.add(def.name);
      }
    } else {
      const maxPurchased = getMaxPurchasedPowerRank(def, hero, maxRank);
      if (maxPurchased < 1) continue;

      const maxAffordableRank =
        def.cost > 0 ? Math.floor(availableForPowers / def.cost) : maxPurchased;
      const upperRank = Math.min(maxPurchased, maxAffordableRank);
      if (upperRank < 1) continue;

      const preferredMax = Math.max(
        1,
        Math.min(upperRank, Math.ceil(maxRank * 0.9)),
      );
      const preferredMin = Math.min(
        preferredMax,
        Math.max(1, Math.floor(maxRank * 0.45)),
      );
      const rank = randomInt(preferredMin, preferredMax, rng);

      const candidatePower: IPower = {
        ...def,
        source,
        rank,
        modifiers: [],
      };
      const testHero: IHero = {
        ...hero,
        powers: [...hero.powers, candidatePower],
      };
      if (calculateBudgetSpent(testHero) <= maxBudget - reserveForPerksAndGear) {
        const withMod = tryAttachRandomModifier(
          candidatePower,
          hero,
          maxBudget - reserveForPerksAndGear,
          rng,
        );
        hero.powers.push(withMod);
        usedPowerNames.add(def.name);
      }
    }
  }

  // 4. Perks (1-3 perks, prioritizing archetype favorites)
  const desiredPerks = randomInt(1, 3, rng);
  const preferredPerks = ALL_PERKS.filter((p) =>
    archetype.preferredPerks.includes(p.name),
  );
  const otherPerks = ALL_PERKS.filter(
    (p) => !archetype.preferredPerks.includes(p.name),
  );
  const perkCandidates = [
    ...shuffle(preferredPerks, rng),
    ...shuffle(otherPerks, rng),
  ];

  for (const def of perkCandidates) {
    if (hero.perks.length >= desiredPerks) break;
    const remaining = maxBudget - calculateBudgetSpent(hero);
    if (remaining < def.cost) continue;

    const cost = def.variableCost
      ? randomInt(
          Math.max(1, def.cost),
          Math.min(remaining, Math.max(1, def.cost) + 2),
          rng,
        )
      : def.cost;

    if (cost <= remaining) {
      const perk: IPerk = {
        ...def,
        cost,
        notes: "",
      };
      hero.perks.push(perk);
    }
  }

  // 5. Flaws (1 to MAX_STARTING_FLAWS distinct flaws, prioritizing archetype favorites)
  const flawCount = randomInt(1, MAX_STARTING_FLAWS, rng);
  const preferredFlaws = ALL_FLAWS.filter((f) =>
    archetype.preferredFlaws.includes(f.name),
  );
  const otherFlaws = ALL_FLAWS.filter(
    (f) => !archetype.preferredFlaws.includes(f.name),
  );
  const chosenFlaws = [
    ...shuffle(preferredFlaws, rng),
    ...shuffle(otherFlaws, rng),
  ].slice(0, flawCount);
  hero.flaws = chosenFlaws.map(
    (def): IFlaw => ({
      ...def,
      notes: "",
    }),
  );

  // 6. Motivation (preferring archetype motivations)
  if (ALL_MOTIVATIONS.length > 0) {
    const preferredMotives = ALL_MOTIVATIONS.filter((m) =>
      archetype.preferredMotivations.includes(m.name),
    );
    const chosenMotive =
      preferredMotives.length > 0 && rng() < 0.8
        ? pickOne(preferredMotives, rng)
        : pickOne(ALL_MOTIVATIONS, rng);
    hero.motivation = chosenMotive.name;
  }

  // 7. Gear (1-2 archetype-matched items respecting remaining budget)
  const desiredGear = randomInt(1, 2, rng);
  const archetypeGear = shuffle(pool.gearByArchetype[archetype.id], rng);
  for (const item of archetypeGear) {
    if (hero.gear.length >= desiredGear) break;
    const remaining = maxBudget - calculateBudgetSpent(hero);
    if (item.cost <= remaining) {
      hero.gear.push({ ...item });
    }
  }
  if (hero.gear.length === 0) {
    const freeItem = archetypeGear.find((g) => g.cost === 0);
    if (freeItem) {
      hero.gear.push({ ...freeItem });
    }
  }

  // 8. Top up remaining Hero Points — prioritize Powers first, then Talents, then Abilities (capped at 30%)
  let remaining = maxBudget - calculateBudgetSpent(hero);
  let guard = 0;
  while (remaining > 0 && guard < 120) {
    guard += 1;
    const roll = rng();

    // Try upgrading an existing per-rank power first (~60% chance)
    const upgradeablePowerIndices = hero.powers
      .map((p, idx) => ({ p, idx }))
      .filter(({ p }) => {
        if (p.costType === "flat") return false;
        const maxPurchased = getMaxPurchasedPowerRank(p, hero, maxRank);
        if (p.rank >= maxPurchased) return false;
        const testPowers = hero.powers.map((item, i) =>
          i === hero.powers.indexOf(p) ? { ...item, rank: item.rank + 1 } : item,
        );
        return calculateBudgetSpent({ ...hero, powers: testPowers }) <= maxBudget;
      })
      .map(({ idx }) => idx);

    if (upgradeablePowerIndices.length > 0 && roll < 0.6) {
      const idx = pickOne(upgradeablePowerIndices, rng);
      hero.powers[idx] = {
        ...hero.powers[idx],
        rank: hero.powers[idx].rank + 1,
      };
      remaining = maxBudget - calculateBudgetSpent(hero);
      continue;
    }

    const eligibleTalents = TALENT_KEYS.filter((k) => hero[k] < maxRank);
    const currentAbilitySpent = ABILITY_KEYS.reduce(
      (sum, k) => sum + hero[k],
      0,
    );
    const eligibleAbilities =
      currentAbilitySpent < maxTotalAbilityBudget
        ? ABILITY_KEYS.filter(
            (abilityKey) =>
              hero[abilityKey] < maxRank &&
              hero.powers.every(
                (p) =>
                  p.costType === "flat" ||
                  p.baseRank !== abilityKey ||
                  hero[abilityKey] + 1 + p.rank <= maxRank,
              ),
          )
        : [];

    if (eligibleTalents.length > 0 && (eligibleAbilities.length === 0 || roll < 0.85)) {
      const key = pickOne(eligibleTalents, rng);
      hero[key] += 1;
      remaining = maxBudget - calculateBudgetSpent(hero);
    } else if (eligibleAbilities.length > 0) {
      const key = pickOne(eligibleAbilities, rng);
      hero[key] += 1;
      remaining = maxBudget - calculateBudgetSpent(hero);
    } else if (upgradeablePowerIndices.length > 0) {
      const idx = pickOne(upgradeablePowerIndices, rng);
      hero.powers[idx] = {
        ...hero.powers[idx],
        rank: hero.powers[idx].rank + 1,
      };
      remaining = maxBudget - calculateBudgetSpent(hero);
    } else {
      break;
    }
  }

  // 9. Finalization identity fields (Pinnacle City Universe lore)
  hero.alias = `${pickOne(pool.aliasPrefixes[archetype.id], rng)} ${pickOne(pool.aliasSuffixes[archetype.id], rng)}`;
  hero.name = `${pickOne(pool.firstNames, rng)} ${pickOne(pool.lastNames, rng)}`;
  hero.team = pickOne(pool.teams[tierBand], rng);
  hero.origin = pickOne(pool.origins[archetype.id], rng);
  hero.description = pickOne(pool.descriptions[archetype.id], rng);
  hero.connections = pickOne(pool.connections[tierBand], rng);
  hero.quote = pickOne(pool.quotes[archetype.id], rng);

  // 10. Sync derived stats
  const derived = calculateDerivedStats(hero, budget);
  hero.edge = derived.edge;
  hero.health = derived.health;
  hero.resolve = derived.resolve;
  hero.heroPoints = derived.heroPointsSpent;

  return hero;
}
