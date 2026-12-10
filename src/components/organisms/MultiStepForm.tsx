import React, { useContext, useMemo, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { useFormContext, useWatch } from "react-hook-form";
import heroSheetPdfUrl from "../../assets/Prowlers_&_Paragons_Ultimate_Edition_Hero_Sheet_FR.pdf";
import { ABILITY_KEYS, TALENT_KEYS } from "../../constants";
import AppContext from "../../contexts/AppContext";
import { useTranslation } from "../../i18n/useTranslation";
import IHero from "../../models/hero";
import { DISPLAY_FONT, MONO_FONT, STITCH_TOKENS } from "../../theme";
import { calculatePowerCost } from "../../utils/heroCalculations";
import { downloadHeroSheetPdf } from "../../utils/pdfExport";
import InfoTooltip from "../atoms/InfoTooltip";
import LanguageSwitcher from "../atoms/LanguageSwitcher";
import AbilityStep from "../molecules/AbilityStep";
import BudgetSelector from "../molecules/BudgetSelector";
import FinalizationStep from "../molecules/FinalizationStep";
import FlawsStep from "../molecules/FlawsStep";
import GearsStep from "../molecules/GearsStep";
import MotivationsStep from "../molecules/MotivationsStep";
import PerksStep from "../molecules/PerksStep";
import PowersStep from "../molecules/PowersStep";
import TalentStep from "../molecules/TalentStep";

export const WIZARD_STEP_KEYS = [
  "abilities",
  "talents",
  "powers",
  "perks",
  "flaws",
  "motivations",
  "gears",
  "finalization",
] as const;

export default function MultiStepForm() {
  const [activeStep, setActiveStep] = useState(0);
  const [isExporting, setIsExporting] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);
  const { state } = useContext(AppContext);
  const { t, locale } = useTranslation();
  const { getValues } = useFormContext<IHero>();
  const watchedHero = useWatch<IHero>();

  const isLastStep = activeStep === WIZARD_STEP_KEYS.length - 1;
  const activeStepKey = WIZARD_STEP_KEYS[activeStep];
  const progressPct = ((activeStep + 1) / WIZARD_STEP_KEYS.length) * 100;

  const stepSubtotal = useMemo(() => {
    switch (activeStepKey) {
      case "abilities":
        return ABILITY_KEYS.reduce(
          (sum, key) => sum + Number(watchedHero[key] ?? 0) * 2,
          0,
        );
      case "talents":
        return TALENT_KEYS.reduce(
          (sum, key) => sum + Number(watchedHero[key] ?? 0),
          0,
        );
      case "powers":
        return (watchedHero.powers ?? []).reduce(
          (sum, p) => sum + calculatePowerCost(p ?? {}),
          0,
        );
      case "perks":
        return (watchedHero.perks ?? []).reduce(
          (sum, p) => sum + Math.max(0, Number(p?.cost ?? 0)),
          0,
        );
      case "gears":
        return (watchedHero.gear ?? []).reduce(
          (sum, g) => sum + Math.max(0, Number(g?.cost ?? 0)),
          0,
        );
      default:
        return null;
    }
  }, [activeStepKey, watchedHero]);

  const handleNext = async () => {
    if (!isLastStep) {
      setActiveStep((prev) => prev + 1);
      return;
    }

    setExportError(null);
    setIsExporting(true);
    try {
      await downloadHeroSheetPdf(
        heroSheetPdfUrl,
        getValues(),
        state.budget,
        locale,
      );
    } catch {
      setExportError(t.pdfError);
    } finally {
      setIsExporting(false);
    }
  };

  const handleBack = () => setActiveStep((prev) => Math.max(prev - 1, 0));

  const renderStep = () => {
    switch (activeStep) {
      case 0:
        return <AbilityStep />;
      case 1:
        return <TalentStep />;
      case 2:
        return <PowersStep />;
      case 3:
        return <PerksStep />;
      case 4:
        return <FlawsStep />;
      case 5:
        return <MotivationsStep />;
      case 6:
        return <GearsStep />;
      case 7:
        return <FinalizationStep />;
      default:
        return null;
    }
  };

  return (
    <Paper
      variant="outlined"
      sx={{
        borderRadius: "12px",
        bgcolor: STITCH_TOKENS.surfaceLow,
        borderColor: STITCH_TOKENS.outlineVariant,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        minHeight: { lg: 760 },
        overflow: "hidden",
      }}
    >
      <Box sx={{ p: 2, display: "flex", flexDirection: "column", gap: 2 }}>
        {/* Top Bar: Brand + EN/FR Toggle */}
        <Stack
          direction="row"
          sx={{
            justifyContent: "space-between",
            alignItems: "center",
            gap: 1.5,
          }}
        >
          <Stack direction="row" spacing={1.25} sx={{ alignItems: "center" }}>
            <Box
              aria-hidden="true"
              sx={{
                width: 36,
                height: 36,
                borderRadius: "8px",
                bgcolor: STITCH_TOKENS.primaryContainer,
                color: STITCH_TOKENS.onPrimaryContainer,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M11 21h-1l1-7H7.5c-.58 0-.57-.32-.38-.66l.1-.16L13 3h1l-1 7h3.5c.49 0 .56.33.47.51l-.07.15L11 21Z" />
              </svg>
            </Box>
            <Box>
              <Typography
                component="h1"
                sx={{
                  fontFamily: DISPLAY_FONT,
                  fontSize: "1.25rem",
                  lineHeight: 1.2,
                  color: STITCH_TOKENS.onSurface,
                }}
              >
                {t.appTitle}
              </Typography>
              <Typography
                variant="caption"
                sx={{ color: STITCH_TOKENS.onSurfaceVariant, display: "block" }}
              >
                {t.appSubtitle}
              </Typography>
            </Box>
          </Stack>

          <LanguageSwitcher />
        </Stack>

        {/* Power Level / Budget Selector */}
        <BudgetSelector />

        {/* Compact 8-Step Clickable Tab Grid + Progress Track */}
        <Box
          component="nav"
          aria-label="Character creation steps"
          sx={{ display: "flex", flexDirection: "column", gap: 1 }}
        >
          <Box
            role="tablist"
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "repeat(4, minmax(0, 1fr))",
                sm: "repeat(8, minmax(0, 1fr))",
              },
              gap: "4px",
            }}
          >
            {WIZARD_STEP_KEYS.map((stepKey, index) => {
              const isActive = index === activeStep;
              return (
                <Box
                  key={stepKey}
                  component="button"
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveStep(index)}
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "3px",
                    px: "4px",
                    py: "7px",
                    borderRadius: "8px",
                    cursor: "pointer",
                    border: isActive
                      ? `1px solid ${STITCH_TOKENS.primaryContainer}`
                      : `1px solid ${STITCH_TOKENS.outlineVariant}`,
                    bgcolor: isActive
                      ? STITCH_TOKENS.primaryContainer
                      : STITCH_TOKENS.surfaceContainer,
                    color: isActive
                      ? STITCH_TOKENS.onPrimaryContainer
                      : STITCH_TOKENS.onSurfaceVariant,
                    transition:
                      "background-color 100ms ease-out, color 100ms ease-out, border-color 100ms ease-out",
                    "&:hover": {
                      color: isActive
                        ? STITCH_TOKENS.onPrimaryContainer
                        : STITCH_TOKENS.onSurface,
                      borderColor: isActive
                        ? STITCH_TOKENS.primaryContainer
                        : STITCH_TOKENS.outline,
                    },
                  }}
                >
                  <Box
                    component="span"
                    sx={{
                      fontFamily: MONO_FONT,
                      fontSize: "0.75rem",
                      fontWeight: 600,
                      lineHeight: 1.1,
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {index + 1}
                  </Box>
                  <Box
                    component="span"
                    sx={{
                      fontSize: "0.66rem",
                      fontWeight: 600,
                      lineHeight: 1.15,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      maxWidth: "100%",
                    }}
                  >
                    {t.steps[stepKey]}
                  </Box>
                </Box>
              );
            })}
          </Box>

          <Box
            sx={{
              width: "100%",
              height: 6,
              borderRadius: 9999,
              bgcolor: STITCH_TOKENS.surfaceHighest,
              overflow: "hidden",
            }}
          >
            <Box
              sx={{
                height: "100%",
                width: `${progressPct}%`,
                borderRadius: 9999,
                bgcolor: STITCH_TOKENS.primaryContainer,
                transition: "width 180ms cubic-bezier(0.2, 0, 0, 1)",
              }}
            />
          </Box>
        </Box>

        {/* Active Step Header */}
        <Stack
          direction="row"
          sx={{
            justifyContent: "space-between",
            alignItems: "center",
            gap: 1.5,
          }}
        >
          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <Typography
              component="h2"
              sx={{
                fontFamily: DISPLAY_FONT,
                fontSize: "1.5rem",
                lineHeight: 1.25,
                color: STITCH_TOKENS.onSurface,
              }}
            >
              {t.steps[activeStepKey]}
            </Typography>
            <InfoTooltip
              title={t.help.steps[activeStepKey]}
              ariaLabel={t.steps[activeStepKey]}
            />
          </Stack>

          {stepSubtotal !== null && (
            <Box
              sx={{
                px: 1.25,
                py: 0.5,
                borderRadius: 9999,
                bgcolor: STITCH_TOKENS.surfaceContainer,
                border: `1px solid ${STITCH_TOKENS.outlineVariant}`,
                fontFamily: MONO_FONT,
                fontSize: "0.75rem",
                fontWeight: 500,
                fontVariantNumeric: "tabular-nums",
                color:
                  activeStepKey === "powers"
                    ? STITCH_TOKENS.primary
                    : STITCH_TOKENS.secondary,
              }}
            >
              {t.spent(stepSubtotal)}
            </Box>
          )}
        </Stack>

        {/* Active Step Content */}
        <Box sx={{ flex: 1 }}>{renderStep()}</Box>

        {exportError && (
          <Alert
            severity="error"
            onClose={() => setExportError(null)}
            sx={{ mt: 1 }}
          >
            {exportError}
          </Alert>
        )}
      </Box>

      {/* Wizard Footer: Back / Step Counter / Next */}
      <Box
        component="footer"
        sx={{
          px: 2,
          py: 1.5,
          borderTop: `1px solid ${STITCH_TOKENS.outlineVariant}`,
          bgcolor: STITCH_TOKENS.surfaceContainer,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 1.5,
        }}
      >
        <Button
          variant="outlined"
          disabled={activeStep === 0}
          onClick={handleBack}
          sx={{ px: 2, py: 0.75 }}
        >
          ← {t.back}
        </Button>

        <Typography
          sx={{
            fontFamily: MONO_FONT,
            fontSize: "0.75rem",
            color: STITCH_TOKENS.onSurfaceVariant,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {t.stepCounter(activeStep + 1, WIZARD_STEP_KEYS.length)}
        </Typography>

        <Button
          variant="contained"
          onClick={handleNext}
          disabled={isExporting}
          sx={{ px: 2, py: 0.75 }}
        >
          {isLastStep
            ? isExporting
              ? t.generatingPdf
              : t.complete
            : `${t.next}: ${t.steps[WIZARD_STEP_KEYS[activeStep + 1]]} →`}
        </Button>
      </Box>
    </Paper>
  );
}
