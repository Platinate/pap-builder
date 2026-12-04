# Project Context — PAP Builder

## Overview & Current State
- **Purpose:** Client-side character builder web application for the superhero tabletop RPG *Prowlers & Paragons: Ultimate Edition* (PPUE).
- **Project Stage:** Active development. The split-screen character-creation flow is implemented with a 7-step MUI wizard (`Abilities`, `Talents`, `Powers`, `Perks`, `Flaws`, `Motivations`, `Gears`), a Power Level / Budget dropdown with automatic trait-cap trimming, extracted JSON reference datasets (`src/data/`), pure PPUE rules & derived-stat calculations (`src/utils/heroCalculations.ts`), and a live sticky `SummaryPanel` with Edge/Health/Resolve cards and Ability/Talent radar charts. Save/export persistence and Pros/Cons modifiers are not yet implemented.

## Tech Stack
- **UI & Language:** React 19 (`^19.3.1`), TypeScript (`^4.9.5`, `strict: true`, `jsx: react-jsx`)
- **UI & Visualization:** Material UI (`@mui/material` `^9.6.0`), Emotion (`@emotion/react`, `@emotion/styled`), MUI X Charts (`@mui/x-charts` `^9.18.1` — `RadarChart`)
- **Forms & State:** `react-hook-form` (`^7.92.0`, `FormProvider` / `useWatch`) for live character form state; React Context (`src/contexts/AppContext/`) for app-level state (budget tier & default hero)
- **Build & Tooling:** Create React App (`react-scripts` `5.0.1`), ESLint (`react-app`, `react-app/jest`)
- **Testing:** Jest + React Testing Library (`@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`)
- **Backend / Database:** None (pure client-side SPA)

## Common Commands
- **Install dependencies:** `npm install`
- **Start dev server (`http://localhost:3000`):** `npm start`
- **Run all tests once (non-interactive):** `npm test -- --watchAll=false`
- **Run a single test file:** `npm test -- --watchAll=false src/app/App.test.tsx`
- **Production build (outputs to `build/`):** `npm run build`

## Architecture & Key Paths
Components follow an Atomic Design folder structure (`atoms/`, `molecules/`, `organisms/`, `pages/`):
- `src/index.tsx` — Entry point mounting `<App />` wrapped in `<AppContextProvider>` under `React.StrictMode`
- `src/app/App.tsx` — Root component rendering `<QuoteJourneyPage />`
- `src/constants.ts` — All 6 PPUE Power Level `BUDGETS` (`Street Level` 75/8d through `Iconic` 200/24d), `ABILITY_KEYS`, `TALENT_KEYS`, `POWER_SOURCES`, and `MAX_STARTING_FLAWS`
- `src/data/` — Extracted PPUE reference JSON files (`powers.json`, `perks.json`, `flaws.json`, `motivations.json`) and validation tests
- `src/utils/heroCalculations.ts` — Pure PPUE calculation engine (`clampRank`, `clampHeroTraitsToLimit`, `calculateBudgetSpent`, `calculateDerivedStats`)
- `src/i18n/` — Typed EN/FR UI translation dictionaries (`translations.ts`) and `useTranslation()` hook (`useTranslation.ts`), persisted via `localStorage` in `AppContext`
- `src/contexts/AppContext/` — React Context (`AppContextProvider`) storing selected `budget`, `locale` (`"en" | "fr"`), and default `hero` state
- `src/models/` — Domain TypeScript interfaces: `hero.ts` (`IHero`, `DEFAULT_HERO`), `power.ts`, `perk.ts`, `flaw.ts`, `motivation.ts`, `gear.ts`
- `src/components/pages/QuoteJourneyPage.tsx` — Main two-column layout wrapping `MultiStepForm` and `SummaryPanel` in `FormProvider` with live Derived Characteristics sync
- `src/components/organisms/MultiStepForm.tsx` — 7-step clickable MUI `Stepper` wizard (`Abilities`, `Talents`, `Powers`, `Perks`, `Flaws`, `Motivations`, `Gears`) with `BudgetSelector`
- `src/components/organisms/SummaryPanel.tsx` — Sticky live summary with Hero Points, Derived Characteristics (Edge, Health, Resolve), `RadarChart`s, and selected item chips
- `src/components/atoms/` — Reusable atoms (`TraitNumberField.tsx`, `LanguageSwitcher.tsx`)
- `src/components/molecules/` — `BudgetSelector.tsx` and step components (`AbilityStep.tsx`, `TalentStep.tsx`, `PowersStep.tsx`, `PerksStep.tsx`, `FlawsStep.tsx`, `MotivationsStep.tsx`, `GearsStep.tsx`)
- `src/setupTests.ts` — Test environment setup (`@testing-library/jest-dom`)
- `rules/Prowlers_&_Paragons_Ultimate_Edition.txt` — Local plain-text PPUE rulebook (~22,367 lines / ~731 KB)
- `.agents/` contains all the md files that could be useful for Gemini in his actions.

## Domain & Rulebook Guidelines (`rules/`)
- **Local reference only:** Treat `rules/Prowlers_&_Paragons_Ultimate_Edition.txt` strictly as local reference material for mechanics and formulas—do not commit `/rules` or copy large verbatim passages into source files.
- **Search selectively, don't read in full:** Because the rulebook is ~731 KB, use targeted keyword searches or line-range reads instead of loading the whole file into context (Table of Contents starts at line 108).
- **Key rulebook sections for character creation:**
  - *Chapter 2: Characters* — Character Types & Hero Point caps, Abilities, Talents, Powers, Pros & Cons, Perks, Flaws, Derived Characteristics (Edge, Health, Resolve, Hero Points), and Finishing Touches.
  - *Chapter 6: Equipment* — Resources, Gear Limits, Armor, Weapons, Gadgets, Vehicles, and Headquarters.

## Coding Conventions & Constraints
- Use TypeScript with strict typing (`strict: true`); avoid `any` when modeling character sheets, powers, modifiers (Pros/Cons), and point-buy calculations.
- Follow the existing Atomic Design component hierarchy (`molecules/`, `organisms/`, `pages/`) and use MUI components + `react-hook-form` for form steps.
- Keep PPUE rules calculations (point costs, rank caps, derived stats) in pure, UI-agnostic TypeScript modules so they are easy to unit test independently of React components.
- Add or update Jest / React Testing Library tests alongside new character creation rules and components.
