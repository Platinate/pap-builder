import React, { useContext, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Paper,
  Stack,
  Step,
  StepButton,
  Stepper,
  Typography,
} from "@mui/material";
import { useFormContext } from "react-hook-form";
import heroSheetPdfUrl from "../../assets/Prowlers_&_Paragons_Ultimate_Edition_Hero_Sheet_FR.pdf";
import AppContext from "../../contexts/AppContext";
import { useTranslation } from "../../i18n/useTranslation";
import IHero from "../../models/hero";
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

  const isLastStep = activeStep === WIZARD_STEP_KEYS.length - 1;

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
        height: "100%",
        p: 2,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Stack
        direction="row"
        sx={{ justifyContent: "space-between", alignItems: "center", mb: 2.5 }}
      >
        <Typography variant="h5" fontWeight={700}>
          {t.appTitle}
        </Typography>
        <LanguageSwitcher />
      </Stack>

      <BudgetSelector />

      <Stepper
        nonLinear
        activeStep={activeStep}
        alternativeLabel
        sx={{ mb: 3 }}
      >
        {WIZARD_STEP_KEYS.map((stepKey, index) => (
          <Step key={stepKey}>
            <StepButton onClick={() => setActiveStep(index)} sx={{ py: 0.5 }}>
              {t.steps[stepKey]}
            </StepButton>
          </Step>
        ))}
      </Stepper>

      <Stack direction="row" spacing={1} sx={{ alignItems: "center", mb: 2.5 }}>
        <Typography variant="h6">
          {t.steps[WIZARD_STEP_KEYS[activeStep]]}
        </Typography>
        <InfoTooltip
          title={t.help.steps[WIZARD_STEP_KEYS[activeStep]]}
          ariaLabel={t.steps[WIZARD_STEP_KEYS[activeStep]]}
        />
      </Stack>

      <Box sx={{ flex: 1 }}>{renderStep()}</Box>

      {exportError && (
        <Alert
          severity="error"
          onClose={() => setExportError(null)}
          sx={{ mt: 1.5 }}
        >
          {exportError}
        </Alert>
      )}

      <Box
        sx={{
          mt: 3,
          pt: 1.5,
          borderTop: 1,
          borderColor: "divider",
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <Button disabled={activeStep === 0} onClick={handleBack}>
          {t.back}
        </Button>

        <Button
          variant="contained"
          onClick={handleNext}
          disabled={isExporting}
        >
          {isLastStep
            ? isExporting
              ? t.generatingPdf
              : t.complete
            : t.next}
        </Button>
      </Box>
    </Paper>
  );
}
